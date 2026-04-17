-- Dino-Flow Database Export
-- Re-creates the full database structure and inserts sample menu data.

-- 1. Drop existing tables to start fresh
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 2. Create Tables
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100),
    icon VARCHAR(100)
);

CREATE TABLE products (
    id VARCHAR(50) PRIMARY KEY,
    category_id VARCHAR(50) REFERENCES categories(id),
    name VARCHAR(100),
    description TEXT,
    price DECIMAL(10, 2),
    calories INT,
    image_name VARCHAR(100)
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    total DECIMAL(10, 2),
    address TEXT,
    payment_method VARCHAR(50), -- 'card' or 'cod'
    card_last4 VARCHAR(4),
    status VARCHAR(50) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INT REFERENCES orders(id),
    product_id VARCHAR(50) REFERENCES products(id),
    quantity INT,
    price DECIMAL(10, 2)
);

-- 3. Insert Sample Categories
INSERT INTO categories (id, name, icon) VALUES ('1', 'Burgers', 'fast-food-outline');
INSERT INTO categories (id, name, icon) VALUES ('2', 'Pizza', 'pizza-outline');
INSERT INTO categories (id, name, icon) VALUES ('3', 'Salads', 'leaf-outline');
INSERT INTO categories (id, name, icon) VALUES ('4', 'Sushi', 'fish-outline');

-- 4. Insert Sample Products
INSERT INTO products (id, category_id, name, description, price, calories, image_name) VALUES 
('p1', '1', 'Classic Cheeseburger', 'Juicy beef patty with melted cheddar, lettuce, and our secret sauce.', 12.99, 650, 'burger.jpg'),
('p1_2', '1', 'Double Bacon Burger', 'Two beef patties, crispy bacon, BBQ sauce, and pepper jack cheese.', 15.99, 950, 'bacon_burger.jpg'),
('p1_3', '1', 'Spicy Chicken Sandwich', 'Crispy fried chicken breast with spicy mayo and pickles.', 11.50, 600, 'chicken_sandwich.jpg'),
('p2', '2', 'Margherita Pizza', 'Wood-fired crust with fresh mozzarella, basil, and tomato sauce.', 15.50, 800, 'pizza.jpg'),
('p2_2', '2', 'Pepperoni Lover Pizza', 'Loaded with double pepperoni and extra mozzarella.', 17.99, 1100, 'pepperoni.jpg'),
('p3', '3', 'Avocado Salad', 'Fresh organic greens, cherry tomatoes, cucumbers, and sliced avocado.', 10.99, 320, 'salad.jpg'),
('p3_2', '3', 'Grilled Chicken Caesar', 'Crisp romaine, grilled chicken breast, parmesan, and Caesar dressing.', 13.50, 450, 'caesar.jpg'),
('p4', '4', 'Spicy Tuna Roll', 'Fresh tuna with spicy mayo, wrapped in rice and seaweed.', 14.00, 410, 'sushi.jpg'),
('p4_2', '4', 'Salmon Nigiri Combo', 'Choice cuts of fresh salmon served over vinegared rice.', 16.50, 380, 'salmon_sushi.jpg');
