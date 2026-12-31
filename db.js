const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

function defaultSeed() {
  const now = Date.now();
  return {
    adminPin: '1234',
    lang: 'bn',
    shops: [
      {
        id: 'shop_saif',
        name: 'সাইফ অনলাইন শপ',
        slug: 'saif-shop',
        district: 'হবিগঞ্জ',
        theme: '#0A4DA2',
        phone: '01718977479',
        bkash: '01718977479',
        nagad: '01718977479',
        dhakaFee: 60,
        outsideFee: 120,
        couponCode: 'WELCOME10',
        couponPercent: 10,
        plan: 'Enterprise',
        status: 'active',
        kycStatus: 'verified',
        nidNumber: '1988361045218',
        showInMarketplace: true,
        tagline: 'বিশ্বস্ত ভ্যারাইটি ও স্মার্ট গ্যাজেট শপ'
      },
      {
        id: 'shop_tech',
        name: 'টেকজোন বিডি',
        slug: 'techzone-bd',
        district: 'ঢাকা',
        theme: '#1D4ED8',
        phone: '01811223344',
        bkash: '01811223344',
        nagad: '01811223344',
        dhakaFee: 60,
        outsideFee: 110,
        couponCode: 'TECH10',
        couponPercent: 10,
        plan: 'Business',
        status: 'active',
        kycStatus: 'verified',
        nidNumber: '1992269011223',
        showInMarketplace: true,
        tagline: 'অরিজিনাল গ্যাজেট ও প্রো এক্সেসরিজ'
      },
      {
        id: 'shop_nandini',
        name: 'নন্দিনী ফ্যাশন',
        slug: 'nandini-fashion',
        district: 'সিলেট',
        theme: '#BE185D',
        phone: '01712345678',
        bkash: '01712345678',
        nagad: '01712345678',
        dhakaFee: 70,
        outsideFee: 120,
        couponCode: 'STYLE10',
        couponPercent: 10,
        plan: 'Business',
        status: 'active',
        kycStatus: 'verified',
        nidNumber: '1990912044551',
        showInMarketplace: true,
        tagline: 'আধুনিক শাড়ি, থ্রি-পিস ও লাইফস্টাইল'
      },
      {
        id: 'shop_organic',
        name: 'অর্গানিক হাট',
        slug: 'organic-hat',
        district: 'চট্টগ্রাম',
        theme: '#047857',
        phone: '01911556677',
        bkash: '01911556677',
        nagad: '01911556677',
        dhakaFee: 60,
        outsideFee: 120,
        couponCode: 'PURE10',
        couponPercent: 10,
        plan: 'Starter',
        status: 'active',
        kycStatus: 'pending',
        nidNumber: '1995154477889',
        showInMarketplace: true,
        tagline: 'শতভাগ খাঁটি সুন্দরবনের মধু ও ঘি'
      }
    ],
    products: [
      {
        id: 'p1', shopId: 'shop_saif', name: 'আল্ট্রা স্মার্ট ওয়াচ (কলিং + হেলথ)',
        category: 'Electronics', price: 1450, oldPrice: 1950, stock: 25, sold: 142, rating: '4.9',
        img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
        funnelHeadline: 'হাতেই থাকুক স্মার্ট কন্ট্রোল — ব্লুটুথ কলিং ও হেলথ ট্র্যাকার!',
        funnelBenefits: ['ব্লুটুথ কলিং ও নোটিফিকেশন সাপোর্ট', '৭ দিন পর্যন্ত লং ব্যাটারি ব্যাকআপ', 'ওয়াটার রেজিস্ট্যান্ট প্রিমিয়াম বডি', 'হাতে পেয়ে চেক করে টাকা পরিশোধের সুবিধা'],
        funnelMinutes: 45
      },
      {
        id: 'p2', shopId: 'shop_saif', name: 'প্রিমিয়াম ওয়াটারপ্রুফ ল্যাপটপ ব্যাকপ্যাক',
        category: 'Variety', price: 1150, oldPrice: 1500, stock: 18, sold: 89, rating: '4.8',
        img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80',
        funnelHeadline: 'বৃষ্টি বা ভ্রমণে ল্যাপটপ থাকবে ১০০% সুরক্ষিত!',
        funnelBenefits: ['ওয়াটারপ্রুফ ও স্ক্র্যাচ-রেজিস্ট্যান্ট ফেব্রিক', 'ইউএসবি চার্জিং পোর্ট সুবিধা', '১৫.৬ ইঞ্চি ল্যাপটপ কম্পার্টমেন্ট', '৬ মাসের রিপ্লেসমেন্ট গ্যারান্টি'],
        funnelMinutes: 30
      },
      {
        id: 'p3', shopId: 'shop_saif', name: 'ডিজিটাল রিচার্জেবল কিচেন স্কেল',
        category: 'Variety', price: 550, oldPrice: 750, stock: 40, sold: 210, rating: '4.7',
        img: 'assets/kitchen-scale.jpg',
        funnelHeadline: 'নিখুঁত ওজন মাপুন সেকেন্ডেই — দোকান ও রান্নাঘরের সেরা সঙ্গী!',
        funnelBenefits: ['১ গ্রাম থেকে ১০ কেজি পর্যন্ত নিখুঁত মাপ', 'অটো অফ পাওয়ার সেভিং মোড', 'স্পষ্ট ব্যাকলিট এলসিডি ডিসপ্লে', 'সারাদেশে দ্রুত হোম ডেলিভারি'],
        funnelMinutes: 60
      },
      {
        id: 'p4', shopId: 'shop_tech', name: 'প্রো এএনসি ওয়্যারলেস ইয়ারবাডস',
        category: 'Electronics', price: 1290, oldPrice: 1750, stock: 32, sold: 176, rating: '4.9',
        img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=80',
        funnelHeadline: 'ক্রিস্টাল ক্লিয়ার সাউন্ড ও নয়েজ ক্যান্সেলেশন এখন সাধ্যের মধ্যে!',
        funnelBenefits: ['অ্যাক্টিভ নয়েজ ক্যান্সেলেশন (ANC)', '৩০ ঘণ্টা প্লেব্যাক টাইম চার্জিং কেসসহ', 'ব্লুটুথ ৫.৩ সুপার ফাস্ট কানেকশন', '১ বছরের অফিশিয়াল ওয়ারেন্টি'],
        funnelMinutes: 40
      },
      {
        id: 'p5', shopId: 'shop_tech', name: 'মিনি পোর্টেবল পাওয়ার ব্যাংক ২০,০০০ mAh',
        category: 'Electronics', price: 1650, oldPrice: 2100, stock: 15, sold: 94, rating: '4.8',
        img: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=80',
        funnelHeadline: 'লোডশেডিং বা ভ্রমণে চার্জ শেষ হওয়ার দিন শেষ!',
        funnelBenefits: ['২২.৫ ওয়াট সুপার ফাস্ট চার্জিং', 'একসাথে ৩টি ডিভাইস চার্জ করা যাবে', 'ডিজিটাল ব্যাটারি পার্সেন্টেজ ডিসপ্লে', 'ওভার-ভোল্টেজ সেফটি প্রোটেকশন'],
        funnelMinutes: 50
      },
      {
        id: 'p6', shopId: 'shop_nandini', name: 'জামদানি প্রিন্ট প্রিমিয়াম কটন শাড়ি',
        category: 'Fashion', price: 1850, oldPrice: 2400, stock: 20, sold: 128, rating: '4.9',
        img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80',
        funnelHeadline: 'উৎসব ও দাওয়াতে আভিজাত্যের ছোঁয়া — খাঁটি সুতি জামদানি শাড়ি!',
        funnelBenefits: ['১০০% আরামদায়ক সফট কটন ফেব্রিক', 'রঙ ওঠার কোনো ভয় নেই', 'ম্যাচিং ব্লাউজ পিস সাথে থাকছে', 'ডেলিভারি ম্যানের সামনে দেখে নেওয়ার সুযোগ'],
        funnelMinutes: 35
      },
      {
        id: 'p7', shopId: 'shop_nandini', name: 'লাক্সারি থ্রি-পিস (এমব্রয়ডারি ওড়নাসহ)',
        category: 'Fashion', price: 1690, oldPrice: 2200, stock: 14, sold: 83, rating: '4.8',
        img: 'assets/threepiece.jpg',
        funnelHeadline: 'গরম ও উৎসব দুইয়ের জন্যই পারফেক্ট ডিজাইনার থ্রি-পিস!',
        funnelBenefits: ['নিখুঁত এমব্রয়ডারি কাজ ও সফট কটন', 'বড় মাপের নামাজি ওড়না', 'যেকোনো সাইজে সহজেই বানানো যাবে', 'এক টাকাও অগ্রিম ছাড়া ক্যাশ অন ডেলিভারি'],
        funnelMinutes: 45
      },
      {
        id: 'p8', shopId: 'shop_nandini', name: 'প্রিমিয়াম লেদার হ্যান্ডব্যাগ (লেডিস)',
        category: 'Fashion', price: 1250, oldPrice: 1650, stock: 19, sold: 67, rating: '4.7',
        img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80',
        funnelHeadline: 'অফিস ও পার্টির স্টাইলিশ সঙ্গী — প্রিমিয়াম লেদার ব্যাগ!',
        funnelBenefits: ['উন্নত মানের পিইউ লেদার ও মজবুত চেইন', 'ভেতরে আলাদা ৩টি পকেট', 'ওয়াটার রেজিস্ট্যান্ট ফিনিশিং', '৩ দিনের ইজি রিটার্ন সুবিধা'],
        funnelMinutes: 30
      },
      {
        id: 'p9', shopId: 'shop_organic', name: 'সুন্দরবনের খাঁটি প্রাকৃতিক মধু (১ কেজি)',
        category: 'Organic', price: 950, oldPrice: 1200, stock: 50, sold: 315, rating: '5.0',
        img: 'assets/honey.jpg',
        funnelHeadline: 'ভেজালমুক্ত সুন্দরবনের ১০০% খাঁটি মধু — পরিবারের সুস্থতার নিশ্চয়তা!',
        funnelBenefits: ['সরাসরি সুন্দরবনের মৌয়ালদের কাছ থেকে সংগৃহীত', 'কোনো চিনি বা কেমিক্যাল মেশানো নেই', 'ল্যাব টেস্টেড ও ফুড-গ্রেড জারে প্যাকিং', 'খাঁটি প্রমাণ না হলে ১০০% টাকা ফেরত'],
        funnelMinutes: 55
      },
      {
        id: 'p10', shopId: 'shop_organic', name: 'পাবনার খাঁটি দানাদার গাওয়া ঘি (৫০০ গ্রাম)',
        category: 'Organic', price: 890, oldPrice: 1100, stock: 30, sold: 198, rating: '4.9',
        img: 'assets/ghee.jpg',
        funnelHeadline: 'খাঁটি দেশি গরুর দুধের মনমাতানো ঘ্রাণ — দানাদার গাওয়া ঘি!',
        funnelBenefits: ['পাবনার খাঁটি দুধের সর থেকে তৈরি', 'কোনো পাম অয়েল বা ডালডা নেই', 'সুগন্ধ ও পুষ্টিগুণে ভরপুর', 'এয়ার-টাইট গ্লাস জারে হোম ডেলিভারি'],
        funnelMinutes: 40
      },
      {
        id: 'p11', shopId: 'shop_organic', name: 'সিলেটের প্রিমিয়াম ব্ল্যাক টি (৫০০ গ্রাম)',
        category: 'Organic', price: 380, oldPrice: 480, stock: 60, sold: 244, rating: '4.8',
        img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=700&q=80',
        funnelHeadline: 'শ্রীমঙ্গলের বাগান থেকে সরাসরি — কড়া লিকার ও চমৎকার ঘ্রাণের চা!',
        funnelBenefits: ['১০০% বাগান-তাজা বিওপি ও পিডি গ্রেড পাতা', 'কড়া লিকার ও প্রাকৃতিক সুঘ্রাণ', 'এয়ার-টাইট ফয়েল প্যাকেজিং', 'পাইকারি ও খুচরা উভয় অর্ডার সুবিধা'],
        funnelMinutes: 50
      },
      {
        id: 'p12', shopId: 'shop_tech', name: 'রিং লাইট + ট্রাইপড স্ট্যান্ড (ভ্লগ ও লাইভ)',
        category: 'Electronics', price: 990, oldPrice: 1350, stock: 22, sold: 112, rating: '4.8',
        img: 'assets/ring-light.jpg',
        funnelHeadline: 'ফেসবুক লাইভ ও প্রোডাক্ট ভিডিও হবে প্রফেশনাল স্টুডিওর মতো!',
        funnelBenefits: ['১০ ইঞ্চি এলইডি রিং লাইট (৩ কালার মোড)', '৭ ফিট মজবুত অ্যাডজাস্টেবল ট্রাইপড', '৩৬০ ডিগ্রি মোবাইল হোল্ডার ফ্রি', 'ইউএসবি পাওয়ার — পাওয়ার ব্যাংকেও চলে'],
        funnelMinutes: 35
      }
    ],
    orders: [
      {
        id: 'SS-1021', shopId: 'shop_saif', source: 'direct_link',
        customerName: 'তানভীর আহমেদ', phone: '01711223344', address: 'রাজানগর, হবিগঞ্জ সদর',
        deliveryArea: 'outside', deliveryFee: 120, discount: 0, couponUsed: '', paymentMethod: 'COD', trxId: '',
        items: [{ productId: 'p1', name: 'আল্ট্রা স্মার্ট ওয়াচ (কলিং + হেলথ)', price: 1450, qty: 1 }],
        total: 1570, status: 'Confirmed', courier: 'Steadfast', trackingCode: 'SF-882910',
        createdAt: new Date(now - 86400000).toISOString()
      },
      {
        id: 'SS-1022', shopId: 'shop_saif', source: 'marketplace',
        customerName: 'সুমাইয়া ইসলাম', phone: '01855667788', address: 'মিরপুর-১০, ঢাকা',
        deliveryArea: 'dhaka', deliveryFee: 60, discount: 0, couponUsed: '', paymentMethod: 'bKash', trxId: 'BKH92KL10',
        items: [{ productId: 'p2', name: 'প্রিমিয়াম ওয়াটারপ্রুফ ল্যাপটপ ব্যাকপ্যাক', price: 1150, qty: 1 }],
        total: 1210, status: 'Shipped', courier: 'Pathao', trackingCode: 'PT-441092',
        createdAt: new Date(now - 43200000).toISOString()
      },
      {
        id: 'SS-1023', shopId: 'shop_nandini', source: 'funnel',
        customerName: 'ফারজানা আক্তার', phone: '01922334499', address: 'জিন্দাবাজার, সিলেট',
        deliveryArea: 'outside', deliveryFee: 120, discount: 0, couponUsed: '', paymentMethod: 'COD', trxId: '',
        items: [{ productId: 'p6', name: 'জামদানি প্রিন্ট প্রিমিয়াম কটন শাড়ি', price: 1850, qty: 1 }],
        total: 1970, status: 'Pending', courier: '', trackingCode: '',
        createdAt: new Date(now - 10800000).toISOString()
      }
    ],
    incompleteOrders: [
      {
        id: 'INC-501', shopId: 'shop_saif', productId: 'p1',
        productName: 'আল্ট্রা স্মার্ট ওয়াচ (কলিং + হেলথ)', price: 1450,
        customerName: 'রাহাত হোসেন', phone: '01799887766', address: 'উত্তরা সেক্টর ৭, ঢাকা',
        createdAt: new Date(now - 1800000).toISOString()
      }
    ],
    payments: [
      {
        id: 'PAY-301', shopId: 'shop_organic', shopName: 'অর্গানিক হাট',
        plan: 'Business', amount: 599, method: 'bKash', trxId: 'BK778899AA',
        status: 'pending', createdAt: new Date(now - 7200000).toISOString()
      }
    ]
  };
}

/* Try Node 22 built-in node:sqlite, otherwise use atomic JSON persistence */
let engine = 'json';
let sqliteDb = null;
const JSON_FILE = path.join(DATA_DIR, 'smartshop.json');
const SQLITE_FILE = path.join(DATA_DIR, 'smartshop.sqlite');

try {
  const { DatabaseSync } = require('node:sqlite');
  sqliteDb = new DatabaseSync(SQLITE_FILE);
  sqliteDb.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS shops (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      district TEXT NOT NULL,
      theme TEXT NOT NULL,
      phone TEXT NOT NULL,
      bkash TEXT NOT NULL,
      nagad TEXT NOT NULL,
      dhaka_fee INTEGER NOT NULL,
      outside_fee INTEGER NOT NULL,
      coupon_code TEXT NOT NULL,
      coupon_percent INTEGER NOT NULL,
      plan TEXT NOT NULL,
      status TEXT NOT NULL,
      kyc_status TEXT NOT NULL,
      nid_number TEXT NOT NULL,
      show_in_marketplace INTEGER NOT NULL,
      tagline TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      shop_id TEXT NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price INTEGER NOT NULL,
      old_price INTEGER NOT NULL,
      stock INTEGER NOT NULL,
      sold INTEGER NOT NULL,
      rating TEXT NOT NULL,
      img TEXT NOT NULL,
      funnel_headline TEXT NOT NULL,
      funnel_benefits TEXT NOT NULL,
      funnel_minutes INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      shop_id TEXT NOT NULL,
      source TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      delivery_area TEXT NOT NULL,
      delivery_fee INTEGER NOT NULL,
      discount INTEGER NOT NULL,
      coupon_used TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      trx_id TEXT NOT NULL,
      items TEXT NOT NULL,
      total INTEGER NOT NULL,
      status TEXT NOT NULL,
      courier TEXT NOT NULL,
      tracking_code TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS incomplete_orders (
      id TEXT PRIMARY KEY,
      shop_id TEXT NOT NULL,
      product_id TEXT NOT NULL,
      product_name TEXT NOT NULL,
      price INTEGER NOT NULL,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS payments (
      id TEXT PRIMARY KEY,
      shop_id TEXT NOT NULL,
      shop_name TEXT NOT NULL,
      plan TEXT NOT NULL,
      amount INTEGER NOT NULL,
      method TEXT NOT NULL,
      trx_id TEXT NOT NULL,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
  engine = 'sqlite';
} catch (err) {
  engine = 'json';
}

function writeSnapshot(data) {
  if (engine === 'sqlite') {
    sqliteDb.exec('BEGIN');
    try {
      sqliteDb.exec('DELETE FROM meta; DELETE FROM shops; DELETE FROM products; DELETE FROM orders; DELETE FROM incomplete_orders; DELETE FROM payments;');
      const insMeta = sqliteDb.prepare('INSERT INTO meta (key, value) VALUES (?, ?)');
      insMeta.run('adminPin', String(data.adminPin || '1234'));
      insMeta.run('lang', String(data.lang || 'bn'));
      insMeta.run('seeded', '1');

      const insShop = sqliteDb.prepare(`INSERT INTO shops
        (id, name, slug, district, theme, phone, bkash, nagad, dhaka_fee, outside_fee, coupon_code, coupon_percent, plan, status, kyc_status, nid_number, show_in_marketplace, tagline)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const s of (data.shops || [])) {
        insShop.run(s.id, s.name, s.slug, s.district || 'ঢাকা', s.theme || '#0A4DA2', s.phone || '', s.bkash || '', s.nagad || '',
          Number(s.dhakaFee ?? 60), Number(s.outsideFee ?? 120), s.couponCode || '', Number(s.couponPercent ?? 0),
          s.plan || 'Starter', s.status || 'active', s.kycStatus || 'pending', s.nidNumber || '', s.showInMarketplace ? 1 : 0, s.tagline || '');
      }

      const insProd = sqliteDb.prepare(`INSERT INTO products
        (id, shop_id, name, category, price, old_price, stock, sold, rating, img, funnel_headline, funnel_benefits, funnel_minutes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const p of (data.products || [])) {
        insProd.run(p.id, p.shopId, p.name, p.category || 'Variety', Number(p.price), Number(p.oldPrice ?? p.price),
          Number(p.stock ?? 20), Number(p.sold ?? 0), String(p.rating || '4.8'), p.img || '',
          p.funnelHeadline || '', JSON.stringify(p.funnelBenefits || []), Number(p.funnelMinutes ?? 40));
      }

      const insOrd = sqliteDb.prepare(`INSERT INTO orders
        (id, shop_id, source, customer_name, phone, address, delivery_area, delivery_fee, discount, coupon_used, payment_method, trx_id, items, total, status, courier, tracking_code, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const o of (data.orders || [])) {
        insOrd.run(o.id, o.shopId, o.source || 'marketplace', o.customerName, o.phone, o.address,
          o.deliveryArea || 'outside', Number(o.deliveryFee ?? 120), Number(o.discount ?? 0), o.couponUsed || '',
          o.paymentMethod || 'COD', o.trxId || '', JSON.stringify(o.items || []), Number(o.total),
          o.status || 'Pending', o.courier || '', o.trackingCode || '', o.createdAt || new Date().toISOString());
      }

      const insInc = sqliteDb.prepare(`INSERT INTO incomplete_orders
        (id, shop_id, product_id, product_name, price, customer_name, phone, address, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const i of (data.incompleteOrders || [])) {
        insInc.run(i.id, i.shopId, i.productId, i.productName, Number(i.price), i.customerName, i.phone, i.address, i.createdAt || new Date().toISOString());
      }

      const insPay = sqliteDb.prepare(`INSERT INTO payments
        (id, shop_id, shop_name, plan, amount, method, trx_id, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const py of (data.payments || [])) {
        insPay.run(py.id, py.shopId, py.shopName, py.plan, Number(py.amount), py.method, py.trxId, py.status || 'pending', py.createdAt || new Date().toISOString());
      }

      sqliteDb.exec('COMMIT');
    } catch (e) {
      sqliteDb.exec('ROLLBACK');
      throw e;
    }
  } else {
    const tmp = JSON_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
    fs.renameSync(tmp, JSON_FILE);
  }
}

function readSnapshot() {
  if (engine === 'sqlite') {
    const seededRow = sqliteDb.prepare("SELECT value FROM meta WHERE key = 'seeded'").get();
    if (!seededRow) {
      const seed = defaultSeed();
      writeSnapshot(seed);
      return seed;
    }
    const metaRows = sqliteDb.prepare('SELECT key, value FROM meta').all();
    const meta = Object.fromEntries(metaRows.map(r => [r.key, r.value]));

    const shops = sqliteDb.prepare('SELECT * FROM shops').all().map(r => ({
      id: r.id, name: r.name, slug: r.slug, district: r.district, theme: r.theme,
      phone: r.phone, bkash: r.bkash, nagad: r.nagad,
      dhakaFee: r.dhaka_fee, outsideFee: r.outside_fee,
      couponCode: r.coupon_code, couponPercent: r.coupon_percent,
      plan: r.plan, status: r.status, kycStatus: r.kyc_status, nidNumber: r.nid_number,
      showInMarketplace: Boolean(r.show_in_marketplace), tagline: r.tagline
    }));

    const products = sqliteDb.prepare('SELECT * FROM products').all().map(r => ({
      id: r.id, shopId: r.shop_id, name: r.name, category: r.category,
      price: r.price, oldPrice: r.old_price, stock: r.stock, sold: r.sold, rating: r.rating,
      img: r.img, funnelHeadline: r.funnel_headline,
      funnelBenefits: JSON.parse(r.funnel_benefits || '[]'),
      funnelMinutes: r.funnel_minutes
    }));

    const orders = sqliteDb.prepare('SELECT * FROM orders ORDER BY created_at DESC').all().map(r => ({
      id: r.id, shopId: r.shop_id, source: r.source,
      customerName: r.customer_name, phone: r.phone, address: r.address,
      deliveryArea: r.delivery_area, deliveryFee: r.delivery_fee,
      discount: r.discount, couponUsed: r.coupon_used,
      paymentMethod: r.payment_method, trxId: r.trx_id,
      items: JSON.parse(r.items || '[]'), total: r.total,
      status: r.status, courier: r.courier, trackingCode: r.tracking_code,
      createdAt: r.created_at
    }));

    const incompleteOrders = sqliteDb.prepare('SELECT * FROM incomplete_orders ORDER BY created_at DESC').all().map(r => ({
      id: r.id, shopId: r.shop_id, productId: r.product_id, productName: r.product_name,
      price: r.price, customerName: r.customer_name, phone: r.phone, address: r.address,
      createdAt: r.created_at
    }));

    const payments = sqliteDb.prepare('SELECT * FROM payments ORDER BY created_at DESC').all().map(r => ({
      id: r.id, shopId: r.shop_id, shopName: r.shop_name, plan: r.plan,
      amount: r.amount, method: r.method, trxId: r.trx_id, status: r.status,
      createdAt: r.created_at
    }));

    return { adminPin: meta.adminPin || '1234', lang: meta.lang || 'bn', shops, products, orders, incompleteOrders, payments };
  } else {
    if (!fs.existsSync(JSON_FILE)) {
      const seed = defaultSeed();
      writeSnapshot(seed);
      return seed;
    }
    return JSON.parse(fs.readFileSync(JSON_FILE, 'utf8'));
  }
}

// Initialize DB on startup
readSnapshot();

module.exports = {
  engine,
  defaultSeed,
  readSnapshot,
  writeSnapshot
};
