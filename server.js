const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, 'data');
const MENU_FILE = path.join(DATA_DIR, 'menu.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

function readJson(filePath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(payload));
}

function sendError(res, statusCode, message) {
  sendJson(res, statusCode, { error: message });
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error('Request body too large.'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function sanitizeString(value, maxLength = 600) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[<>]/g, '').slice(0, maxLength);
}

function getPublicPath(urlPath) {
  const cleanUrl = decodeURIComponent(urlPath.split('?')[0]);
  const safePath = cleanUrl === '/' ? '/index.html' : cleanUrl;
  const resolvedPath = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!resolvedPath.startsWith(PUBLIC_DIR)) return null;
  return resolvedPath;
}

function serveStatic(req, res) {
  const filePath = getPublicPath(req.url);
  if (!filePath) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      const fallback = path.join(PUBLIC_DIR, 'index.html');
      fs.createReadStream(fallback).pipe(res);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const headers = {
      'Content-Type': mimeTypes[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=604800, immutable'
    };
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(res);
  });
}

function summarizeOrder(order, menu) {
  const itemsById = new Map(menu.items.map(item => [item.id, item]));
  let subtotal = 0;

  const safeItems = (Array.isArray(order.items) ? order.items : []).map(entry => {
    const menuItem = itemsById.get(entry.id);
    const quantity = Math.max(1, Math.min(Number(entry.quantity) || 1, 99));
    const selectedOptions = Array.isArray(entry.selectedOptions) ? entry.selectedOptions : [];
    const optionTotal = selectedOptions.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
    const basePrice = menuItem ? Number(menuItem.price) : Number(entry.basePrice) || 0;
    const itemTotal = (basePrice + optionTotal) * quantity;
    subtotal += itemTotal;

    return {
      id: sanitizeString(entry.id, 80),
      name: menuItem ? menuItem.name : { en: sanitizeString(entry.name || 'Menu item', 120), ar: sanitizeString(entry.name || 'عنصر من القائمة', 120) },
      quantity,
      basePrice,
      selectedOptions: selectedOptions.map(opt => ({
        group: sanitizeString(opt.group, 120),
        name: sanitizeString(opt.name, 120),
        price: Number(opt.price) || 0
      })),
      notes: sanitizeString(entry.notes || '', 300),
      itemTotal: Number(itemTotal.toFixed(2))
    };
  });

  const tax = subtotal * Number(menu.restaurant.taxRate || 0);
  const serviceFee = Number(menu.restaurant.serviceFee || 0);
  const total = subtotal + tax + serviceFee;

  return {
    tableNumber: sanitizeString(order.tableNumber || '', 20),
    language: order.language === 'ar' ? 'ar' : 'en',
    customerNote: sanitizeString(order.customerNote || '', 500),
    items: safeItems,
    totals: {
      subtotal: Number(subtotal.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      serviceFee: Number(serviceFee.toFixed(2)),
      total: Number(total.toFixed(2))
    }
  };
}

async function handleApi(req, res) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  const menu = readJson(MENU_FILE, null);
  if (!menu) {
    sendError(res, 500, 'Menu data could not be loaded.');
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && url.pathname === '/api/health') {
    sendJson(res, 200, { ok: true, timestamp: new Date().toISOString() });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/menu') {
    sendJson(res, 200, menu);
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/categories') {
    sendJson(res, 200, { categories: menu.categories });
    return;
  }

  if (req.method === 'GET' && url.pathname.startsWith('/api/menu/')) {
    const id = url.pathname.split('/').pop();
    const item = menu.items.find(entry => entry.id === id);
    if (!item) {
      sendError(res, 404, 'Menu item not found.');
      return;
    }
    sendJson(res, 200, item);
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/orders') {
    try {
      const rawBody = await readRequestBody(req);
      const parsedBody = rawBody ? JSON.parse(rawBody) : {};
      const summary = summarizeOrder(parsedBody, menu);

      if (!summary.items.length) {
        sendError(res, 400, 'Order must include at least one item.');
        return;
      }

      const order = {
        id: `ORD-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
        status: 'received',
        createdAt: new Date().toISOString(),
        ...summary
      };

      const orders = readJson(ORDERS_FILE, []);
      orders.unshift(order);
      writeJson(ORDERS_FILE, orders.slice(0, 500));
      sendJson(res, 201, order);
    } catch (error) {
      sendError(res, 400, 'Invalid order payload.');
    }
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/orders') {
    const orders = readJson(ORDERS_FILE, []);
    sendJson(res, 200, { orders });
    return;
  }

  sendError(res, 404, 'API route not found.');
}

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/api/')) {
    handleApi(req, res);
    return;
  }
  serveStatic(req, res);
});

server.listen(PORT, () => {
  console.log(`Responsive restaurant menu app running at http://localhost:${PORT}`);
});
