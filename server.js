const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'akash@0703',
  database: 'platinumrx_db'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('Connected to MySQL');
  }
});

app.get('/search', (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  let sql = 'SELECT * FROM products WHERE 1=1';
  let params = [];

  if (q) {
    sql += ' AND name LIKE ?';
    params.push(`%${q}%`);
  }

  if (category) {
    sql += ' AND category = ?';
    params.push(category);
  }

  if (minPrice) {
    sql += ' AND price >= ?';
    params.push(minPrice);
  }

  if (maxPrice) {
    sql += ' AND price <= ?';
    params.push(maxPrice);
  }

  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});