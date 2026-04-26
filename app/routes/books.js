const express = require('express');
const router = express.Router();
const pool = require('../db');
const logger = require('../logger');

router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM books');
  logger.info('Fetched books');
  res.json(result.rows);
});

router.post('/', async (req, res) => {
  const { title, price } = req.body;
  await pool.query('INSERT INTO books(title, price) VALUES($1,$2)', [title, price]);
  logger.info('Book added');
  res.send('Book added');
});

module.exports = router;