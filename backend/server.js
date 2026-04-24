const express = require('express');
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Log all requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Error handling for the process
process.on('uncaughtException', (err) => {
  console.error('CRITICAL UNCAUGHT EXCEPTION:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('CRITICAL UNHANDLED REJECTION:', reason);
});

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
    console.error('Menu Fetch Error:', err.message);
    res.status(500).json({ 
      error: 'Server error fetching menu', 
      details: err.message,
      hint: 'Check if PostgreSQL is running and the dinoflow_db database is accessible.'
    });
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

// 3. User Signup
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Please provide name, email, and password.' });
  }

  try {
    const existingUser = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'Email already exists.' });
    }

    // Plaintext password storage (NOT RECOMMENDED for production)
    const newUser = await db.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, password]
    );

    res.status(201).json({ user: newUser.rows[0] });
  } catch (err) {
    console.error('Signup Error:', err.message);
    res.status(500).json({ error: 'Server error during signup.' });
  }
});

// 4. User Login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Please provide email and password.' });
  }

  try {
    const userResult = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userResult.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid credentials.' });
    }

    const user = userResult.rows[0];
    
    // Direct string comparison for plaintext passwords
    if (password !== user.password) {
      return res.status(400).json({ error: 'Invalid credentials.' });
    }

    // Exclude password from the response
    const { password: _, ...userWithoutPassword } = user;
    res.status(200).json({ user: userWithoutPassword });
  } catch (err) {
    console.error('Login Error:', err.message);
    res.status(500).json({ error: 'Server error during login.' });
  }
});

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Event loop is active. Server should stay alive.');
});

server.on('error', (err) => {
  console.error('SERVER ERROR:', err);
});
