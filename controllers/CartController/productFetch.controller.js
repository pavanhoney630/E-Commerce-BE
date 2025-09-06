const Cart = require("../../models/CartModel/cartSchema.model");

// ✅ Get all products + user cart
const getProductsAndCart = async (req, res) => {
  try {
    const userId = req.user.id;

    // Use native fetch (built into Node 22)
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) throw new Error("Failed to fetch products from API");
    const products = await response.json();

    // Get user cart from DB
    const cart = await Cart.findOne({ userId });

    res.status(200).json({
      success: true,
      message: "Products Fetched successfully",
      products,
      cart: cart || { items: [] },
    });
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getProductsAndCart,
};
