# Dino-Flow 🦖 - Professional Fullstack Restaurant App

Dino-Flow is a premium, high-fidelity restaurant application built for **Assignment 2** using React Native (Frontend) and Node.js/Express (Backend) with a local PostgreSQL database. The app features a clean minimalist design, dynamic categories, and a real-time table reservation system.

## 📁 Project Structure

This project is organized into four main components for easy setup and review:

1.  **app folder (Frontend)**: Contains the React Native / Expo codebase, UI screens (Home, Menu, Profile, Checkout), and state management (Zustand).
2.  **backend folder (Server)**: A Node.js and Express API server that acts as a secure middleman between the app and the database.
3.  **database.sql file**: Contains all the SQL commands (`CREATE TABLE`, `INSERT INTO`) needed to recreate the database structure and sample data locally.
4.  **README.md**: This file, providing project details and setup instructions.

## ✨ Features

- **Cash on Delivery (COD)**: A dedicated payment flow allowing customers to place orders and pay upon arrival, with a clean UI toggle on the checkout screen.
- **Dynamic Menu**: Real-time filtering by categories (Burgers, Pizza, Salad, Sushi) fetched directly from the SQL database.
- **Table Reservation**: Select date, time, and guest count with confirmation alerts.
- **Favorites System**: Keep track of your most-loved dishes.
- **Secure Checkout**: Integrated validation for delivery addresses and payment methods.
- **Responsive Layout**: Utilizing `SafeAreaView` to beautifully handle mobile notches and navigation bars.

## 🚀 Setup Instructions

### 1. Database Setup (PostgreSQL)
Ensure you have PostgreSQL installed.
1.  Open your terminal or pgAdmin.
2.  Create a new database named `dinoflow_db`.
3.  Execute the commands provided in the `database.sql` file at the root of the project to build the tables and insert sample data.

### 2. Backend Configuration
1.  Navigate to the `backend` folder: `cd backend`.
2.  Install dependencies: `npm install`.
3.  Create a `.env` file in the `backend` folder and add your credentials:
    ```env
    DB_USER=postgres
    DB_PASSWORD=your_password
    DB_HOST=localhost
    DB_PORT=5432
    DB_NAME=dinoflow_db
    PORT=5000
    ```
4.  Start the server: `node server.js`.

### 3. Frontend App Setup
1.  Navigate to the root directory (or remain in root): `cd ..`.
2.  Install dependencies: `npm install`.
3.  Start the Expo dev server: `npm start` (or `npm run web` for browser view).
4.  Scan the QR code with **Expo Go** on your mobile device.

## 🔒 Git Protection
This project uses a `.gitignore` file to ensure that local sensitive data (like the `.env` database passwords) and heavy dependencies (`node_modules`) are never uploaded to GitHub.
