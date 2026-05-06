import { menu } from '../_shared/menu-data.js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function json(data, init = {}) {
  return Response.json(data, {
    ...init,
    headers: {
      ...corsHeaders,
      'Cache-Control': 'no-store',
      ...(init.headers || {})
    }
  });
}

function sanitizeString(value, maxLength = 600) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[<>]/g, '').slice(0, maxLength);
}

function localizedName(value, language = 'en') {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[language] || value.en || value.ar || '';
}

function createOrderId() {
  const date = new Date().toISOString().slice(0, 10).replaceAll('-', '');
  const random = crypto.randomUUID().slice(0, 8).toUpperCase();
  return `ORD-${date}-${random}`;
}

function normalizeSelectedOptions(menuItem, clientOptions, language) {
  const validOptions = [];
  const requested = Array.isArray(clientOptions) ? clientOptions : [];

  for (const option of requested) {
    const group = (menuItem.options || []).find(entry => entry.id === option.groupId || localizedName(entry.name, language) === option.group);
    if (!group) continue;

    const choice = (group.choices || []).find(entry => entry.id === option.choiceId || localizedName(entry.name, language) === option.name);
    if (!choice) continue;

    validOptions.push({
      groupId: group.id,
      choiceId: choice.id,
      group: localizedName(group.name, language),
      name: localizedName(choice.name, language),
      price: Number(choice.price) || 0
    });
  }

  return validOptions;
}

function summarizeOrder(payload) {
  const language = payload?.language === 'ar' ? 'ar' : 'en';
  const itemsById = new Map((menu.items || []).map(item => [item.id, item]));
  let subtotal = 0;

  const items = (Array.isArray(payload?.items) ? payload.items : [])
    .map(entry => {
      const menuItem = itemsById.get(entry?.id);
      if (!menuItem) return null;

      const quantity = Math.max(1, Math.min(Number(entry.quantity) || 1, 99));
      const selectedOptions = normalizeSelectedOptions(menuItem, entry.selectedOptions, language);
      const optionTotal = selectedOptions.reduce((sum, option) => sum + option.price, 0);
      const basePrice = Number(menuItem.price) || 0;
      const itemTotal = Number(((basePrice + optionTotal) * quantity).toFixed(2));
      subtotal += itemTotal;

      return {
        id: menuItem.id,
        name: localizedName(menuItem.name, language),
        basePrice,
        quantity,
        selectedOptions,
        notes: sanitizeString(entry.notes || '', 300),
        itemTotal
      };
    })
    .filter(Boolean);

  if (!items.length) {
    const error = new Error('Order must include at least one valid menu item.');
    error.status = 400;
    throw error;
  }

  const tax = Number((subtotal * Number(menu.restaurant?.taxRate || 0)).toFixed(2));
  const serviceFee = Number(menu.restaurant?.serviceFee || 0);
  const total = Number((subtotal + tax + serviceFee).toFixed(2));

  return {
    id: createOrderId(),
    status: 'received',
    stored: false,
    createdAt: new Date().toISOString(),
    tableNumber: sanitizeString(payload?.tableNumber || '', 20),
    language,
    customerNote: sanitizeString(payload?.customerNote || '', 500),
    items,
    totals: {
      subtotal: Number(subtotal.toFixed(2)),
      tax,
      serviceFee,
      total
    }
  };
}

async function ensureSchemaIfPossible(env) {
  if (!env.DB) return false;

  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      status TEXT NOT NULL DEFAULT 'received',
      created_at TEXT NOT NULL,
      table_number TEXT,
      language TEXT,
      customer_note TEXT,
      subtotal REAL NOT NULL,
      tax REAL NOT NULL,
      service_fee REAL NOT NULL,
      total REAL NOT NULL,
      items_json TEXT NOT NULL
    )
  `).run();

  await env.DB.prepare(`
    CREATE INDEX IF NOT EXISTS idx_orders_created_at
    ON orders(created_at DESC)
  `).run();

  return true;
}

async function saveOrderIfDatabaseExists(env, order) {
  const hasDatabase = await ensureSchemaIfPossible(env);
  if (!hasDatabase) return order;

  await env.DB.prepare(`
    INSERT INTO orders (
      id,
      status,
      created_at,
      table_number,
      language,
      customer_note,
      subtotal,
      tax,
      service_fee,
      total,
      items_json
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
    .bind(
      order.id,
      order.status,
      order.createdAt,
      order.tableNumber,
      order.language,
      order.customerNote,
      order.totals.subtotal,
      order.totals.tax,
      order.totals.serviceFee,
      order.totals.total,
      JSON.stringify(order.items)
    )
    .run();

  return { ...order, stored: true };
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders
  });
}

export async function onRequestPost({ request, env }) {
  try {
    const payload = await request.json();
    const order = summarizeOrder(payload);
    const savedOrder = await saveOrderIfDatabaseExists(env, order);

    return json(savedOrder, { status: 201 });
  } catch (error) {
    return json({
      error: error.message || 'Invalid order payload.'
    }, {
      status: error.status || 400
    });
  }
}

export async function onRequestGet({ env }) {
  try {
    const hasDatabase = await ensureSchemaIfPossible(env);

    if (!hasDatabase) {
      return json({
        orders: [],
        databaseConnected: false,
        note: 'No D1 database binding named DB is configured yet. Order POST requests still return a waiter-readable order, but order history is not persisted until D1 is connected.'
      });
    }

    const result = await env.DB.prepare(`
      SELECT *
      FROM orders
      ORDER BY created_at DESC
      LIMIT 100
    `).all();

    const orders = (result.results || []).map(row => ({
      id: row.id,
      status: row.status,
      stored: true,
      createdAt: row.created_at,
      tableNumber: row.table_number,
      language: row.language,
      customerNote: row.customer_note,
      items: JSON.parse(row.items_json || '[]'),
      totals: {
        subtotal: row.subtotal,
        tax: row.tax,
        serviceFee: row.service_fee,
        total: row.total
      }
    }));

    return json({
      orders,
      databaseConnected: true
    });
  } catch (error) {
    return json({
      error: 'Could not load orders.',
      details: error.message
    }, {
      status: 500
    });
  }
}
