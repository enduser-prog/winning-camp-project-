const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// ── GET /api/products ─────────────────────────────────────────
// Returns all products. Supports ?search= and ?category= query params.
router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    // Search by name (case-insensitive)
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    // Filter by category
    if (category && category !== "All") {
      filter.category = category;
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// ── GET /api/products/categories ─────────────────────────────
// Returns distinct category names (for the filter bar)
router.get("/categories", async (req, res) => {
  try {
    const categories = await Product.distinct("category");
    res.json(["All", ...categories]);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

// ── GET /api/products/:id ─────────────────────────────────────
// Returns a single product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

module.exports = router;
