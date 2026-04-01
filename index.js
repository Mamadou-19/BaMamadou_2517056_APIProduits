const express = require('express');
const app = express();

const productRoutes = require('./routes/products');

// middleware JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// route test
app.get('/', (req, res) => {
  res.send('welcome to the api server');
});

//  utiliser /products (comme demandé)
app.use('/products', productRoutes);

// serveur
app.listen(5000, () => {
  console.log('Server is running on port 5000');
});