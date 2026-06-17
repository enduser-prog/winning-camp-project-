const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// ── GET /api/cart/:sessionId ──────────────────────────────────
// Fetch the cart for a session, populating product details
router.get("/:sessionId", async (req, res) => {
  try {
    const cart = await Cart.findOne({
      sessionId: req.params.sessionId,
    }).populate("items.productId");

    if (!cart) return res.json({ sessionId: req.params.sessionId, items: [] });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cart" });
  }
});

// ── POST /api/cart/:sessionId/add ────────────────────────────
// Add a product to the cart (or increase quantity if already there)
router.post("/:sessionId/add", async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const { sessionId } = req.params;

    // Find or create the cart for this session
    let cart = await Cart.findOne({ sessionId });
    if (!cart) {
      cart = new Cart({ sessionId, items: [] });
    }

    // Check if the item is already in the cart
    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    await cart.save();
    await cart.populate("items.productId");
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: "Failed to add to cart" });
  }
});

// ── PUT /api/cart/:sessionId/update ──────────────────────────
// Update quantity of an item in the cart
router.put("/:sessionId/update", async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const cart = await Cart.findOne({ sessionId: req.params.sessionId });
    if (!cart) return res.status(404).json({ error: "Cart not found" });

    if (quantity <= 0) {
      // Remove item if quantity goes to 0
      cart.items = cart.items.filter(
        (item) => item.productId.toString() !== productId
      );
    } else {
      const item = cart.items.find(
        (item) => item.productId.toString() === productId
      );
      if (item) item.quantity = quantity;
    }

    await cart.save();
    await cart.populate("items.productId");
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: "Failed to update cart" });
  }
});

// ── DELETE /api/cart/:sessionId/remove/:productId ────────────
// Remove a specific item from the cart
router.delete("/:sessionId/remove/:productId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ sessionId: req.params.sessionId });
    if (!cart) return res.status(404).json({ error: "Cart not found" });

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== req.params.productId
    );

    await cart.save();
    await cart.populate("items.productId");
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: "Failed to remove item" });
  }
});

// ── DELETE /api/cart/:sessionId/clear ────────────────────────
// Empty the entire cart (used after checkout)
router.delete("/:sessionId/clear", async (req, res) => {
  try {
    await Cart.findOneAndDelete({ sessionId: req.params.sessionId });
    res.json({ message: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ error: "Failed to clear cart" });
  }
});

module.exports = router;
