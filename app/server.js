require('./otel');

const express = require('express');
const app = express();
app.use(express.json());

const books = require('./routes/books');
const orders = require('./routes/orders');

app.use('/books', books);
app.use('/orders', orders);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});