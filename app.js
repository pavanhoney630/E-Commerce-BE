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

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route Not Found' });
});
app.use('/', (req, res) => {
    res.send("API WORKING").status(200).json({ success: false, message: 'API WORKING' });
});

module.exports = app;