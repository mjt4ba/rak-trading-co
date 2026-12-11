// RAK Trading Co. – backend (Express). Serves the API and the frontend in /public.
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { business, categories, products } = require('./catalog');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'change-me';
const DB_FILE = path.join(__dirname, 'data', 'db.json');
const FREE_DELIVERY_ABOVE = 5000, DELIVERY_FEE = 150;

// --- tiny JSON database (swap for MongoDB/Postgres later if needed) ---
function readDB() {
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
  catch { return { orders: [], messages: [] }; }
}
function writeDB(db) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  fs.writeFileSync(DB_FILE + '.tmp', JSON.stringify(db, null, 2));
  fs.renameSync(DB_FILE + '.tmp', DB_FILE);
}
const cleanPhone = s => String(s || '').replace(/\D/g, '').slice(-10);
const str = (s, max = 300) => String(s || '').trim().slice(0, max);

app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// --- catalogue ---
app.get('/api/info', (req, res) => res.json({ business, categories }));
app.get('/api/products', (req, res) => {
  const { category, q } = req.query;
  let list = products;
  if (category) list = list.filter(x => x.category === category);
  if (q) { const t = String(q).toLowerCase(); list = list.filter(x => (x.name + x.brand + x.desc).toLowerCase().includes(t)); }
  res.json(list);
});
app.get('/api/products/:id', (req, res) => {
  const item = products.find(x => x.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Product not found' });
  const related = products.filter(x => x.category === item.category && x.id !== item.id).slice(0, 4);
  res.json({ ...item, related });
});

// --- orders ---
app.post('/api/orders', (req, res) => {
  const { items, customer = {}, delivery = 'delivery', payment = 'cod' } = req.body || {};
  const name = str(customer.name, 80), phone = cleanPhone(customer.phone);
  const address = str(customer.address, 400), pincode = str(customer.pincode, 6);
  if (!name) return res.status(400).json({ error: 'Enter your name.' });
  if (phone.length !== 10) return res.status(400).json({ error: 'Enter a 10-digit mobile number.' });
  if (delivery === 'delivery' && (!address || !/^\d{6}$/.test(pincode))) return res.status(400).json({ error: 'Enter your delivery address and 6-digit pincode.' });
  if (!Array.isArray(items) || !items.length) return res.status(400).json({ error: 'Your cart is empty.' });

  // prices always come from the server catalogue, never from the browser
  const lines = [];
  for (const it of items) {
    const prod = products.find(x => x.id === it.id);
    const qty = Math.min(Math.max(parseInt(it.qty, 10) || 0, 1), 999);
    if (!prod) return res.status(400).json({ error: 'A product in your cart is no longer available.' });
    lines.push({ id: prod.id, name: prod.name, price: prod.price, unit: prod.unit, qty, total: prod.price * qty });
  }
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const deliveryFee = delivery === 'pickup' || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  const order = {
    id: 'RAK' + Date.now().toString().slice(-6) + crypto.randomInt(10, 99),
    items: lines, subtotal, deliveryFee, total: subtotal + deliveryFee,
    customer: { name, phone, address, pincode, email: str(customer.email, 120), notes: str(customer.notes, 500) },
    delivery: delivery === 'pickup' ? 'pickup' : 'delivery',
    payment: payment === 'store' ? 'Pay at store' : 'Cash on delivery',
    status: 'Placed', createdAt: new Date().toISOString()
  };
  const db = readDB(); db.orders.unshift(order); writeDB(db);
  res.status(201).json(order);
});
app.get('/api/orders', (req, res) => {
  const phone = cleanPhone(req.query.phone);
  if (phone.length !== 10) return res.status(400).json({ error: 'Enter a 10-digit mobile number.' });
  res.json(readDB().orders.filter(o => o.customer.phone === phone));
});
app.get('/api/orders/:id', (req, res) => {
  const o = readDB().orders.find(x => x.id === req.params.id);
  if (!o || o.customer.phone !== cleanPhone(req.query.phone)) return res.status(404).json({ error: 'Order not found' });
  res.json(o);
});

// --- contact form ---
app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body || {};
  if (!str(name) || cleanPhone(phone).length !== 10 || !str(message)) return res.status(400).json({ error: 'Enter your name, 10-digit mobile number and message.' });
  const db = readDB();
  db.messages.unshift({ id: crypto.randomUUID(), name: str(name, 80), phone: cleanPhone(phone), message: str(message, 1000), createdAt: new Date().toISOString() });
  writeDB(db);
  res.status(201).json({ ok: true });
});

// --- owner endpoints (send header x-admin-key) ---
const admin = (req, res, next) => req.get('x-admin-key') === ADMIN_KEY ? next() : res.status(401).json({ error: 'Unauthorised' });
app.get('/api/admin/orders', admin, (req, res) => res.json(readDB().orders));
app.get('/api/admin/messages', admin, (req, res) => res.json(readDB().messages));
app.patch('/api/admin/orders/:id', admin, (req, res) => {
  const allowed = ['Placed', 'Confirmed', 'Out for delivery', 'Ready for pickup', 'Delivered', 'Cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ error: 'Status must be one of: ' + allowed.join(', ') });
  const db = readDB(); const o = db.orders.find(x => x.id === req.params.id);
  if (!o) return res.status(404).json({ error: 'Order not found' });
  o.status = req.body.status; writeDB(db); res.json(o);
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.listen(PORT, () => console.log(`RAK Trading Co. running on http://localhost:${PORT}`));
