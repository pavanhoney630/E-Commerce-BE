const express = require("express");
const {
  addToCart,
  removeFromCart,
  updateCartItem,
} = require("../../controllers/CartController/cart.controller");
const {getProductsAndCart} = require("../../controllers/CartController/productFetch.controller")
const authToken = require("../../middlewares/Auth.middleware");

const router = express.Router();

// Fetch products
router.get("/products-cart", authToken, getProductsAndCart);

// Add Prodct to cart
router.post("/add/:productId", authToken, addToCart);

//Update cart Item
router.put("/update/:productId", authToken, updateCartItem);

//remove cart Item
router.delete("/remove/:productId", authToken, removeFromCart);

module.exports = router;
