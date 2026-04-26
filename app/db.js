const { Pool } = require('pg');

const pool = new Pool({
  host: 'postgres',
  user: 'postgres',
  password: 'postgres',
  database: 'bookstore'
});

module.exports = pool;