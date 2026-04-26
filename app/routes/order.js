const express = require('express');
const router = express.Router();
const pool = require('../db');
const logger = require('../logger');

router.post('/', async (req, res) => {
  const { book_id, quantity } = req.body;

  await pool.query(
    'INSERT INTO orders(book_id, quantity) VALUES($1,$2)',
    [book_id, quantity]
  );

  logger.info('Order placed');
  res.send('Order successful');
});

module.exports = router;