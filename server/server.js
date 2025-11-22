// server.js
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '1234567890',
  database: process.env.DB_NAME || 'wild_wonders',
  waitForConnections: true,
  connectionLimit: 10,
});

app.get('/api/zoos', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM zoos ORDER BY id');
  res.json(rows);
});

app.get('/api/animals', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM animals ORDER BY id');
  res.json(rows);
});

app.get('/api/reservations', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM reservations ORDER BY created_at DESC');
  res.json(rows);
});

app.post('/api/reservations', async (req, res) => {
  const { name, email, date, slot, qty, zoo } = req.body;
  if(!name || !email || !date) return res.status(400).json({ error: 'Missing fields' });
  const [result] = await pool.query('INSERT INTO reservations (name,email,visit_date,slot,qty,zoo) VALUES (?,?,?,?,?,?)', [name,email,date,slot,qty,zoo]);
  const [rows] = await pool.query('SELECT * FROM reservations WHERE id = ?', [result.insertId]);
  res.status(201).json(rows[0]);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Server listening on ${PORT}`));

