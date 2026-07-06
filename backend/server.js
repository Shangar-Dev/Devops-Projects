const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const places = [
  { id: 1, name: 'لقی سلێمانی - سەهۆڵەکە' },
  { id: 2, name: 'لقی هەولێر - ئیمپایەر' },
  { id: 3, name: 'لقی کەرکوک - شۆڕیجە' }
];

const menu = [
  { 
    id: 1, 
    name: 'ئێسپرێسۆ', 
    desc: 'قاوەیەکی خەست و بەهێز بۆ سەرەتای ڕۆژ',
    price: 2.0, 
    img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=300&q=80' 
  },
  { 
    id: 2, 
    name: 'کاپوچینۆ', 
    desc: 'تێکەڵەیەکی نایاب لە قاوە و کەفی شیر',
    price: 3.5, 
    img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=300&q=80' 
  },
  { 
    id: 3, 
    name: 'لاتێی سارد', 
    desc: 'قاوەی سارد لەگەڵ پارچە سەهۆڵ و شیری فرێش',
    price: 4.0, 
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80' 
  },
  { 
    id: 4, 
    name: 'کارامێل ماکیاتۆ', 
    desc: 'قاوەی شیرین بە تامی کارامێلی سروشتی',
    price: 4.5, 
    img: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=300&q=80' 
  }
];

let allOrders = [];

app.get('/api/places', (req, res) => res.json(places));
app.get('/api/menu', (req, res) => res.json(menu));

app.post('/api/orders', (req, res) => {
  const { userName, placeId, items, total } = req.body;
  const newOrder = {
    id: allOrders.length + 1,
    userName, placeId, items, total,
    date: new Date().toISOString()
  };
  allOrders.push(newOrder);
  setTimeout(() => { // کەمێک دواخستن بۆ بینینی ئەنیمەیشنی لۆدینگ
    res.status(201).json({ message: 'داواکارییەکەت وەرگیرا!', order: newOrder });
  }, 1000);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));