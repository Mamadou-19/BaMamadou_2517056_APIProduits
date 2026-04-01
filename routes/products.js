// routes for products
const express = require('express');
const router = express.Router();
// import the database connection
const db = require('../config/db');
// get all products
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, price } = req.body || {};

    if (!name || !price) {
      return res.status(400).json({ error: "name and price required" });
    }

    const [result] = await db.query(
      'INSERT INTO products (name, price) VALUES (?, ?)',
      [name, price]
    );

    res.status(201).json({ id: result.insertId, name, price });

  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
module.exports = router;
