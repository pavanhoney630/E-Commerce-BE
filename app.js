const express = require('express');
const app = express();

const cors = require('cors');
const bodyParser = require('body-parser');

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

//User Routes Variables
const AuthRoutes = require('./routes/AuthRoutes/Auth.routes');

//Cart Routes variables
const cartRoutes = require('./routes/CartRoutes/cart.routes')

//User Routes
app.use('/api/auth', AuthRoutes);

//cart Routes
app.use('/api/cart',cartRoutes)

module.exports = app;