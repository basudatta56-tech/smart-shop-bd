const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 8080);

app.use(express.json({ limit: '2mb' }));

// Serve only public assets (never expose server.js, db.js, or data/)
app.use('/assets', express.static(path.join(__dirname, 'assets'), { maxAge: '7d' }));

function requireAdmin(req, res, next) {
  const snap = db.readSnapshot();
  const pin = String(req.headers['x-admin-pin'] || req.body?.pin || '').trim();
  if (!pin || pin !== snap.adminPin) {
    return res.status(401).json({ error: 'Invalid admin PIN' });
  }
  req.snap = snap;
  next();
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, engine: db.engine, timestamp: new Date().toISOString() });
});

app.get('/api/bootstrap', (req, res) => {
  const snap = db.readSnapshot();
  // Never expose adminPin in public bootstrap
  const { adminPin, ...publicState } = snap;
  res.json(publicState);
});

app.patch('/api/lang', (req, res) => {
  const snap = db.readSnapshot();
  const lang = req.body?.lang === 'en' ? 'en' : 'bn';
  snap.lang = lang;
  db.writeSnapshot(snap);
  res.json({ lang });
});

/* ----------------- SHOPS ----------------- */
app.post('/api/shops', (req, res) => {
  const snap = db.readSnapshot();
  const b = req.body || {};
  const name = String(b.name || '').trim();
  if (!name) return res.status(400).json({ error: 'Store name is required' });

  let slug = String(b.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!slug) slug = 'shop-' + Math.floor(100 + Math.random() * 900);
  if (snap.shops.some(s => s.slug === slug)) slug += '-' + Math.floor(10 + Math.random() * 90);

  const phone = String(b.phone || '').trim();
  const newShop = {
    id: 'shop_' + Date.now(),
    name,
    slug,
    district: String(b.district || 'ঢাকা').trim(),
    theme: String(b.theme || '#1D4ED8'),
    phone,
    bkash: String(b.bkash || phone),
    nagad: String(b.nagad || phone),
    dhakaFee: Number(b.dhakaFee ?? 60),
    outsideFee: Number(b.outsideFee ?? 120),
    couponCode: String(b.couponCode || 'WELCOME10').toUpperCase(),
    couponPercent: Number(b.couponPercent ?? 10),
    plan: String(b.plan || 'Business'),
    status: 'active',
    kycStatus: 'pending',
    nidNumber: '',
    showInMarketplace: true,
    tagline: String(b.tagline || 'নতুন অনলাইন শপ')
  };
  snap.shops.unshift(newShop);
  db.writeSnapshot(snap);
  res.status(201).json(newShop);
});

app.patch('/api/shops/:id', (req, res) => {
  const snap = db.readSnapshot();
  const s = snap.shops.find(x => x.id === req.params.id);
  if (!s) return res.status(404).json({ error: 'Shop not found' });

  const b = req.body || {};
  if (typeof b.name === 'string' && b.name.trim()) s.name = b.name.trim();
  if (typeof b.slug === 'string') {
    const clean = b.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (clean && !snap.shops.some(other => other.id !== s.id && other.slug === clean)) {
      s.slug = clean;
    }
  }
  if (typeof b.tagline === 'string') s.tagline = b.tagline.trim();
  if (typeof b.district === 'string') s.district = b.district.trim();
  if (typeof b.theme === 'string') s.theme = b.theme;
  if (typeof b.phone === 'string') s.phone = b.phone.trim();
  if (typeof b.bkash === 'string') s.bkash = b.bkash.trim();
  if (typeof b.nagad === 'string') s.nagad = b.nagad.trim();
  if (b.dhakaFee !== undefined) s.dhakaFee = Number(b.dhakaFee);
  if (b.outsideFee !== undefined) s.outsideFee = Number(b.outsideFee);
  if (typeof b.couponCode === 'string') s.couponCode = b.couponCode.trim().toUpperCase();
  if (b.couponPercent !== undefined) s.couponPercent = Math.min(90, Math.max(0, Number(b.couponPercent)));
  if (typeof b.nidNumber === 'string') s.nidNumber = b.nidNumber.trim();
  if (typeof b.showInMarketplace === 'boolean') s.showInMarketplace = b.showInMarketplace;

  db.writeSnapshot(snap);
  res.json(s);
});

/* ----------------- PRODUCTS ----------------- */
app.post('/api/products', (req, res) => {
  const snap = db.readSnapshot();
  const b = req.body || {};
  const shop = snap.shops.find(s => s.id === b.shopId);
  if (!shop) return res.status(400).json({ error: 'Invalid shopId' });
  const name = String(b.name || '').trim();
  const price = Number(b.price);
  if (!name || !Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: 'Valid name and price required' });
  }

  const prod = {
    id: 'p' + Date.now(),
    shopId: shop.id,
    name,
    category: String(b.category || 'Variety'),
    price,
    oldPrice: Number(b.oldPrice || Math.round(price * 1.2)),
    stock: Number(b.stock ?? 20),
    sold: Number(b.sold ?? 0),
    rating: String(b.rating || '4.9'),
    img: String(b.img || '').trim(),
    funnelHeadline: String(b.funnelHeadline || `${name} — সীমিত সময়ের বিশেষ অফার!`),
    funnelBenefits: Array.isArray(b.funnelBenefits) && b.funnelBenefits.length
      ? b.funnelBenefits
      : ['১০০% অরিজিনাল পণ্য', 'ক্যাশ অন ডেলিভারি সুবিধা', 'সারাদেশে দ্রুত হোম ডেলিভারি'],
    funnelMinutes: Number(b.funnelMinutes ?? 40)
  };
  snap.products.unshift(prod);
  db.writeSnapshot(snap);
  res.status(201).json(prod);
});

app.put('/api/products/:id', (req, res) => {
  const snap = db.readSnapshot();
  const p = snap.products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Product not found' });

  const b = req.body || {};
  if (typeof b.name === 'string' && b.name.trim()) p.name = b.name.trim();
  if (b.price !== undefined && Number(b.price) > 0) {
    p.price = Number(b.price);
    p.oldPrice = b.oldPrice !== undefined ? Number(b.oldPrice) : Math.round(p.price * 1.2);
  }
  if (b.stock !== undefined) p.stock = Number(b.stock);
  if (typeof b.category === 'string') p.category = b.category;
  if (typeof b.img === 'string') p.img = b.img.trim();
  if (typeof b.funnelHeadline === 'string') p.funnelHeadline = b.funnelHeadline;
  if (Array.isArray(b.funnelBenefits)) p.funnelBenefits = b.funnelBenefits;
  if (b.funnelMinutes !== undefined) p.funnelMinutes = Number(b.funnelMinutes);

  db.writeSnapshot(snap);
  res.json(p);
});

app.delete('/api/products/:id', (req, res) => {
  const snap = db.readSnapshot();
  const before = snap.products.length;
  snap.products = snap.products.filter(p => p.id !== req.params.id);
  if (snap.products.length === before) return res.status(404).json({ error: 'Product not found' });
  db.writeSnapshot(snap);
  res.json({ ok: true });
});

/* ----------------- ORDERS & TRACKING ----------------- */
app.get('/api/orders/track/:id', (req, res) => {
  const snap = db.readSnapshot();
  const q = String(req.params.id || '').trim().toUpperCase();
  const o = snap.orders.find(x => x.id.toUpperCase() === q);
  if (!o) return res.status(404).json({ error: 'Order not found' });
  const sh = snap.shops.find(s => s.id === o.shopId);
  res.json({ ...o, shopName: sh ? sh.name : '' });
});

app.post('/api/orders', (req, res) => {
  const snap = db.readSnapshot();
  const incoming = Array.isArray(req.body?.orders) ? req.body.orders : [req.body];
  const created = [];

  for (const raw of incoming) {
    if (!raw || !raw.shopId || !raw.customerName || !raw.phone || !Array.isArray(raw.items) || !raw.items.length) {
      return res.status(400).json({ error: 'Invalid order payload' });
    }
    const sh = snap.shops.find(s => s.id === raw.shopId);
    if (!sh) return res.status(400).json({ error: 'Unknown shopId' });

    const area = raw.deliveryArea === 'dhaka' ? 'dhaka' : 'outside';
    const fee = area === 'dhaka' ? sh.dhakaFee : sh.outsideFee;
    let sub = 0;
    const cleanItems = [];

    for (const item of raw.items) {
      const prod = snap.products.find(p => p.id === item.productId);
      const qty = Math.max(1, parseInt(item.qty || 1, 10));
      const unitPrice = prod ? prod.price : Number(item.price || 0);
      sub += unitPrice * qty;
      cleanItems.push({
        productId: item.productId,
        name: prod ? prod.name : String(item.name || 'Item'),
        price: unitPrice,
        qty
      });
      if (prod) {
        prod.stock = Math.max(0, prod.stock - qty);
        prod.sold = (prod.sold || 0) + qty;
      }
    }

    const code = String(raw.couponCode || '').trim().toUpperCase();
    const discount = (code && sh.couponCode && sh.couponCode.toUpperCase() === code && sh.couponPercent > 0)
      ? Math.round((sub * sh.couponPercent) / 100) : 0;

    const order = {
      id: 'SS-' + Math.floor(1000 + Math.random() * 9000),
      shopId: sh.id,
      source: ['direct_link', 'marketplace', 'funnel'].includes(raw.source) ? raw.source : 'marketplace',
      customerName: String(raw.customerName).trim(),
      phone: String(raw.phone).trim(),
      address: String(raw.address || '').trim(),
      deliveryArea: area,
      deliveryFee: fee,
      discount,
      couponUsed: discount > 0 ? code : '',
      paymentMethod: String(raw.paymentMethod || 'COD'),
      trxId: String(raw.trxId || '').trim(),
      items: cleanItems,
      total: Math.max(0, sub - discount) + fee,
      status: 'Pending',
      courier: '',
      trackingCode: '',
      createdAt: new Date().toISOString()
    };

    snap.orders.unshift(order);
    created.push(order);

    // Clear matching incomplete lead(s)
    const prodIds = new Set(cleanItems.map(i => i.productId));
    snap.incompleteOrders = snap.incompleteOrders.filter(
      inc => !(inc.phone === order.phone && prodIds.has(inc.productId))
    );
  }

  db.writeSnapshot(snap);
  res.status(201).json({ orders: created });
});

app.patch('/api/orders/:id', (req, res) => {
  const snap = db.readSnapshot();
  const o = snap.orders.find(x => x.id === req.params.id);
  if (!o) return res.status(404).json({ error: 'Order not found' });

  const b = req.body || {};
  if (typeof b.status === 'string') o.status = b.status;
  if (typeof b.courier === 'string') {
    o.courier = b.courier;
    o.trackingCode = b.trackingCode || (b.courier.slice(0, 2).toUpperCase() + '-' + Math.floor(100000 + Math.random() * 900000));
    if (!b.status) o.status = 'Shipped';
  }
  db.writeSnapshot(snap);
  res.json(o);
});

/* ----------------- INCOMPLETE LEADS ----------------- */
app.post('/api/incomplete', (req, res) => {
  const snap = db.readSnapshot();
  const b = req.body || {};
  const phone = String(b.phone || '').trim();
  const product = snap.products.find(p => p.id === b.productId);
  if (!product || phone.replace(/\D/g, '').length < 6) {
    return res.status(400).json({ error: 'Valid productId and 6+ digit phone required' });
  }

  const existing = snap.incompleteOrders.find(i => i.phone === phone && i.productId === product.id);
  if (existing) {
    existing.customerName = String(b.customerName || existing.customerName).trim() || existing.customerName;
    existing.address = String(b.address || existing.address).trim() || existing.address;
    existing.createdAt = new Date().toISOString();
    db.writeSnapshot(snap);
    return res.json(existing);
  }

  const inc = {
    id: 'INC-' + Math.floor(100 + Math.random() * 900),
    shopId: product.shopId,
    productId: product.id,
    productName: product.name,
    price: product.price,
    customerName: String(b.customerName || 'অজ্ঞাত ক্রেতা').trim(),
    phone,
    address: String(b.address || 'ঠিকানা দেয়নি').trim(),
    createdAt: new Date().toISOString()
  };
  snap.incompleteOrders.unshift(inc);
  db.writeSnapshot(snap);
  res.status(201).json(inc);
});

app.post('/api/incomplete/:id/convert', (req, res) => {
  const snap = db.readSnapshot();
  const inc = snap.incompleteOrders.find(i => i.id === req.params.id);
  if (!inc) return res.status(404).json({ error: 'Incomplete lead not found' });

  const sh = snap.shops.find(s => s.id === inc.shopId);
  const fee = sh?.outsideFee || 120;
  const order = {
    id: 'SS-' + Math.floor(1000 + Math.random() * 9000),
    shopId: inc.shopId,
    source: 'funnel',
    customerName: inc.customerName,
    phone: inc.phone,
    address: inc.address,
    deliveryArea: 'outside',
    deliveryFee: fee,
    discount: 0,
    couponUsed: '',
    paymentMethod: 'COD',
    trxId: '',
    items: [{ productId: inc.productId, name: inc.productName, price: inc.price, qty: 1 }],
    total: inc.price + fee,
    status: 'Confirmed',
    courier: '',
    trackingCode: '',
    createdAt: new Date().toISOString()
  };
  snap.orders.unshift(order);
  snap.incompleteOrders = snap.incompleteOrders.filter(i => i.id !== inc.id);
  db.writeSnapshot(snap);
  res.status(201).json(order);
});

app.delete('/api/incomplete/:id', (req, res) => {
  const snap = db.readSnapshot();
  snap.incompleteOrders = snap.incompleteOrders.filter(i => i.id !== req.params.id);
  db.writeSnapshot(snap);
  res.json({ ok: true });
});

/* ----------------- BILLING PAYMENTS ----------------- */
app.post('/api/payments', (req, res) => {
  const snap = db.readSnapshot();
  const b = req.body || {};
  const s = snap.shops.find(x => x.id === b.shopId);
  if (!s) return res.status(400).json({ error: 'Shop not found' });

  const pay = {
    id: 'PAY-' + Math.floor(100 + Math.random() * 900),
    shopId: s.id,
    shopName: s.name,
    plan: String(b.plan || 'Business'),
    amount: Number(b.amount || 599),
    method: String(b.method || 'bKash'),
    trxId: String(b.trxId || '').trim(),
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  if (!pay.trxId) return res.status(400).json({ error: 'TrxID required' });
  snap.payments.unshift(pay);
  db.writeSnapshot(snap);
  res.status(201).json(pay);
});

/* ----------------- SUPER ADMIN ----------------- */
app.post('/api/admin/verify', requireAdmin, (req, res) => {
  res.json({ ok: true });
});

app.patch('/api/admin/shops/:id/status', requireAdmin, (req, res) => {
  const s = req.snap.shops.find(x => x.id === req.params.id);
  if (!s) return res.status(404).json({ error: 'Shop not found' });
  s.status = s.status === 'active' ? 'suspended' : 'active';
  db.writeSnapshot(req.snap);
  res.json(s);
});

app.patch('/api/admin/shops/:id/kyc', requireAdmin, (req, res) => {
  const s = req.snap.shops.find(x => x.id === req.params.id);
  if (!s) return res.status(404).json({ error: 'Shop not found' });
  s.kycStatus = req.body?.kycStatus === 'verified' ? 'verified' : 'pending';
  db.writeSnapshot(req.snap);
  res.json(s);
});

app.patch('/api/admin/payments/:id', requireAdmin, (req, res) => {
  const p = req.snap.payments.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Payment not found' });
  const status = req.body?.status === 'approved' ? 'approved' : 'rejected';
  p.status = status;
  if (status === 'approved') {
    const s = req.snap.shops.find(x => x.id === p.shopId);
    if (s) { s.plan = p.plan; s.status = 'active'; }
  }
  db.writeSnapshot(req.snap);
  res.json(p);
});

app.post('/api/admin/pin', requireAdmin, (req, res) => {
  const nextPin = String(req.body?.newPin || '').trim();
  if (nextPin.length < 4) return res.status(400).json({ error: 'PIN must be at least 4 characters' });
  req.snap.adminPin = nextPin;
  db.writeSnapshot(req.snap);
  res.json({ ok: true });
});

app.get('/api/admin/backup', requireAdmin, (req, res) => {
  res.setHeader('Content-Disposition', 'attachment; filename="smart_shop_backup.json"');
  res.json(req.snap);
});

app.post('/api/admin/import', requireAdmin, (req, res) => {
  const incoming = req.body?.data;
  if (!incoming || !Array.isArray(incoming.shops) || !Array.isArray(incoming.products)) {
    return res.status(400).json({ error: 'Invalid backup payload' });
  }
  if (!incoming.adminPin) incoming.adminPin = req.snap.adminPin;
  db.writeSnapshot(incoming);
  const { adminPin, ...publicState } = incoming;
  res.json(publicState);
});

app.post('/api/admin/reset', requireAdmin, (req, res) => {
  const seed = db.defaultSeed();
  db.writeSnapshot(seed);
  const { adminPin, ...publicState } = seed;
  res.json(publicState);
});

/* ----------------- SPA & CLEAN STOREFRONT ROUTING ----------------- */
app.get(['/', '/index.html', '/:slug'], (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Smart Shop server running on http://localhost:${PORT} (DB engine: ${db.engine})`);
});
