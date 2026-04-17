const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// --- ROUTES ---

// 1. Get Menu (Categories + Products combined or separate)
app.get('/api/menu', async (req, res) => {
  try {
    const catsRes = await db.query('SELECT * FROM categories');
    const prodsRes = await db.query('SELECT * FROM products');
    res.json({
      categories: catsRes.rows,
      products: prodsRes.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching menu' });
  }
});

// 2. Place Order
app.post('/api/orders', async (req, res) => {
  const { userId, total, items, address, paymentMethod, cardLast4 } = req.body;
  
  try {
    // Start transaction
    await db.query('BEGIN');
    
    // Insert order
    const orderRes = await db.query(
      `INSERT INTO orders (user_id, total, address, payment_method, card_last4, status) 
       VALUES ($1, $2, $3, $4, $5, 'Pending') RETURNING id`,
      [userId || null, total, address, paymentMethod, cardLast4 || null]
    );
    
    const orderId = orderRes.rows[0].id;

    // Insert order items
    for (const item of items) {
      await db.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price) 
         VALUES ($1, $2, $3, $4)`,
        [orderId, item.id, item.quantity, item.price]
      );
    }
    
    await db.query('COMMIT');
    res.status(201).json({ message: 'Order created successfully', orderId });
  } catch (err) {
    await db.query('ROLLBACK');
    console.error(err);
    res.status(500).json({ error: 'Server error placing order' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
