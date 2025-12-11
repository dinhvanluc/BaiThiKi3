require('dotenv').config();
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');


const productsRouter = require('./routes/products');


const app = express();
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/productdb';


// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


// Static
app.use(express.static(path.join(__dirname, 'public')));


// Body parser
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


// Routes
app.use('/', productsRouter);
app.use('/api', productsRouter); // API endpoints under /api


// Connect DB and start
mongoose
.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => {
console.log('Connected to MongoDB');
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
})
.catch(err => {
console.error('MongoDB connection error:', err);
});