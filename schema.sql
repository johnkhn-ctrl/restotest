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
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at
ON orders(created_at DESC);
