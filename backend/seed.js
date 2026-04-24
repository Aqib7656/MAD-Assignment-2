const db = require('./db');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const CATEGORIES = [
  { id: '1', name: 'Burgers', icon: 'fast-food-outline' },
  { id: '2', name: 'Pizza', icon: 'pizza-outline' },
  { id: '3', name: 'Salads', icon: 'leaf-outline' },
  { id: '4', name: 'Sushi', icon: 'fish-outline' },
];

const PRODUCTS = [
  { id: 'p1', categoryId: '1', name: 'Classic Cheeseburger', description: 'Juicy beef patty with melted cheddar, lettuce, and our secret sauce.', price: 12.99, calories: 650, image: 'burger.jpg' },
  { id: 'p1_2', categoryId: '1', name: 'Double Bacon Burger', description: 'Two beef patties, crispy bacon, BBQ sauce, and pepper jack cheese.', price: 15.99, calories: 950, image: 'bacon_burger.jpg' },
  { id: 'p1_3', categoryId: '1', name: 'Spicy Chicken Sandwich', description: 'Crispy fried chicken breast with spicy mayo and pickles.', price: 11.50, calories: 600, image: 'chicken_sandwich.jpg' },
  { id: 'p2', categoryId: '2', name: 'Margherita Pizza', description: 'Wood-fired crust with fresh mozzarella, basil, and tomato sauce.', price: 15.50, calories: 800, image: 'pizza.jpg' },
  { id: 'p2_2', categoryId: '2', name: 'Pepperoni Lover Pizza', description: 'Loaded with double pepperoni and extra mozzarella.', price: 17.99, calories: 1100, image: 'pepperoni.jpg' },
  { id: 'p3', categoryId: '3', name: 'Avocado Salad', description: 'Fresh organic greens, cherry tomatoes, cucumbers, and sliced avocado.', price: 10.99, calories: 320, image: 'salad.jpg' },
  { id: 'p3_2', categoryId: '3', name: 'Grilled Chicken Caesar', description: 'Crisp romaine, grilled chicken breast, parmesan, and Caesar dressing.', price: 13.50, calories: 450, image: 'caesar.jpg' },
  { id: 'p4', categoryId: '4', name: 'Spicy Tuna Roll', description: 'Fresh tuna with spicy mayo, wrapped in rice and seaweed.', price: 14.00, calories: 410, image: 'sushi.jpg' },
  { id: 'p4_2', categoryId: '4', name: 'Salmon Nigiri Combo', description: 'Choice cuts of fresh salmon served over vinegared rice.', price: 16.50, calories: 380, image: 'salmon_sushi.jpg' },
];

async function seed() {
  try {
    console.log('Connecting to database and dropping old tables if they exist...');
    await db.query('DROP TABLE IF EXISTS order_items CASCADE');
    await db.query('DROP TABLE IF EXISTS orders CASCADE');
    await db.query('DROP TABLE IF EXISTS products CASCADE');
    await db.query('DROP TABLE IF EXISTS categories CASCADE');
    await db.query('DROP TABLE IF EXISTS users CASCADE');
    
    console.log('Creating tables...');
    await db.query(`
      CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        password VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await db.query(`
      CREATE TABLE categories (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(100),
        icon VARCHAR(100)
      )
    `);

    await db.query(`
      CREATE TABLE products (
        id VARCHAR(50) PRIMARY KEY,
        category_id VARCHAR(50) REFERENCES categories(id),
        name VARCHAR(100),
        description TEXT,
        price DECIMAL(10, 2),
        calories INT,
        image_name VARCHAR(100)
      )
    `);

    await db.query(`
      CREATE TABLE orders (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        total DECIMAL(10, 2),
        address TEXT,
        payment_method VARCHAR(50),
        card_last4 VARCHAR(4),
        status VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await db.query(`
      CREATE TABLE order_items (
        id SERIAL PRIMARY KEY,
        order_id INT REFERENCES orders(id),
        product_id VARCHAR(50) REFERENCES products(id),
        quantity INT,
        price DECIMAL(10, 2)
      )
    `);

    console.log('Inserting mock categories...');
    for (const cat of CATEGORIES) {
      await db.query('INSERT INTO categories (id, name, icon) VALUES ($1, $2, $3)', [cat.id, cat.name, cat.icon]);
    }

    console.log('Inserting mock products...');
    for (const prod of PRODUCTS) {
      await db.query(
        'INSERT INTO products (id, category_id, name, description, price, calories, image_name) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [prod.id, prod.categoryId, prod.name, prod.description, prod.price, prod.calories, prod.image]
      );
    }

    console.log('✅ Database seeded perfectly!');
  } catch (err) {
    console.error('❌ Error seeding database:', err);
  } finally {
    process.exit();
  }
}

seed();
