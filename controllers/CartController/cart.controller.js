const Cart = require("../../models/CartModel/cartSchema.model")

// ✅ Add product to cart
const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const {productId} = req.params;
    const {  quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [{ productId, quantity }] });
    } else {
      const itemIndex = cart.items.findIndex((i) => i.productId === productId);
      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ productId, quantity });
      }
    }

    await cart.save();
    res.status(200).json({ success: true, message:"Product added to Cart Successfully",cart });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to add product in to cart"|| error.message });
  }
};

// ✅ Remove product from cart
const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    let cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter((i) => i.productId !== productId);
    await cart.save();

    res.status(200).json({ success: true,message:"Item removed successfully", cart });
  } catch (error) {
    res.status(500).json({ success: false, message:"Failed to remove Item"|| error.message });
  }
};

// ✅ Update quantity
const updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const {productId} = req.params
    const { quantity } = req.body;

    let cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    const item = cart.items.find((i) => i.productId === productId);
    if (!item) return res.status(404).json({ success: false, message: "Item not in cart" });

    if (quantity <= 0) {
      cart.items = cart.items.filter((i) => i.productId !== productId);
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    res.status(200).json({ success: true, message:"Item updated successfully",cart });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update Item"|| error.message });
  }
};

module.exports = {
    addToCart,
    removeFromCart,
    updateCartItem

}