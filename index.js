const express = require('express');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let db;

// Initialize Database and Start Server
(async () => {
    db = await open({
        filename: './database.sqlite',
        driver: sqlite3.Database
    });
    // Welcome Route
app.get('/', (req, res) => {
    res.send('<h1>E-Commerce API is Live</h1><p>Go to <a href="/api/products">/api/products</a> to see the data.</p>');
});
    // Create a Table automatically
    await db.exec(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            price REAL
        );
    `);

    // Add sample data if empty
    const count = await db.get('SELECT COUNT(*) as count FROM products');
    if (count.count === 0) {
        await db.run('INSERT INTO products (name, price) VALUES (?, ?)', "Gaming Mouse", 1500);
        await db.run('INSERT INTO products (name, price) VALUES (?, ?)', "Mechanical Keyboard", 4500);
    }

    app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
})();

// API to get products
app.get('/api/products', async (req, res) => {
    const products = await db.all('SELECT * FROM products');
    res.json(products);
});