const Product = require("./models/Product");

const sampleProducts = [
  // ── Electronics ─────────────────────────────────────────────
  {
    name: "Wireless Noise-Cancelling Headphones",
    description:
      "Immerse yourself in sound with 40-hour battery life, adaptive noise cancellation, and a foldable design perfect for travel. Bluetooth 5.2 with multipoint connection for two devices at once.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    category: "Electronics",
    rating: 4.7,
    reviews: 2341,
  },
  {
    name: "Smart Watch Pro",
    description:
      "Track your fitness, sleep, and heart rate with this sleek smartwatch. Features GPS, 50m water resistance, a 7-day battery, and integrates with both iOS and Android.",
    price: 129.00,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    category: "Electronics",
    rating: 4.5,
    reviews: 1872,
  },
  {
    name: "Portable Bluetooth Speaker",
    description:
      "360° immersive sound in a compact waterproof (IPX7) design. 20 hours of playtime, built-in microphone for calls, and a rugged yet stylish fabric finish.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    category: "Electronics",
    rating: 4.4,
    reviews: 987,
  },

  // ── Fashion ──────────────────────────────────────────────────
  {
    name: "Classic Leather Sneakers",
    description:
      "Timeless white leather sneakers with a cushioned insole and durable rubber outsole. A versatile everyday shoe that pairs with everything from jeans to chinos.",
    price: 64.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    category: "Fashion",
    rating: 4.6,
    reviews: 3120,
  },
  {
    name: "Minimalist Tote Bag",
    description:
      "Premium canvas tote with leather handles, internal zip pocket, and reinforced stitching. Carries up to 15 kg — ideal for college, work, or the weekend market.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
    category: "Fashion",
    rating: 4.3,
    reviews: 654,
  },
  {
    name: "Polarised Aviator Sunglasses",
    description:
      "UV400 polarised lenses in a classic gold aviator frame. Lightweight stainless steel construction with spring hinges and a microfibre pouch included.",
    price: 27.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    category: "Fashion",
    rating: 4.2,
    reviews: 445,
  },

  // ── Home & Living ────────────────────────────────────────────
  {
    name: "Ceramic Pour-Over Coffee Set",
    description:
      "Brew café-quality coffee at home with this hand-thrown ceramic dripper and matching carafe. Includes a stainless steel filter and cork coaster. Capacity: 600 ml.",
    price: 42.00,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    category: "Home",
    rating: 4.8,
    reviews: 890,
  },
  {
    name: "Scented Soy Candle Set",
    description:
      "Set of three hand-poured soy wax candles in amber glass jars: cedarwood, vanilla bloom, and coastal breeze. 40-hour burn time each. Perfect for gifting.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=600&q=80",
    category: "Home",
    rating: 4.6,
    reviews: 1234,
  },

  // ── Books ────────────────────────────────────────────────────
  {
    name: "Atomic Habits",
    description:
      "James Clear's #1 New York Times bestseller on building good habits and breaking bad ones through tiny changes that deliver remarkable results. Paperback, 320 pages.",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80",
    category: "Books",
    rating: 4.9,
    reviews: 52100,
  },
  {
    name: "Design Systems Handbook",
    description:
      "A comprehensive guide to creating, documenting, and maintaining design systems for digital products. Essential reading for UI/UX designers and frontend engineers.",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80",
    category: "Books",
    rating: 4.5,
    reviews: 760,
  },

  // ── Sports ───────────────────────────────────────────────────
  {
    name: "Foam Yoga Mat",
    description:
      "6 mm thick eco-friendly TPE yoga mat with alignment lines, non-slip surface on both sides, and a carry strap. 183 × 61 cm. Available in sage green and charcoal.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1601925228619-5b5a75c8d18d?w=600&q=80",
    category: "Sports",
    rating: 4.4,
    reviews: 2105,
  },
  {
    name: "Insulated Water Bottle 1L",
    description:
      "Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 12. BPA-free stainless steel, wide-mouth lid, and a durable powder-coat finish.",
    price: 22.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80",
    category: "Sports",
    rating: 4.7,
    reviews: 3890,
  },
];

async function seedProducts() {
  try {
    await Product.insertMany(sampleProducts);
    console.log("🌱 Seeded 12 sample products");
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
  }
}

module.exports = { seedProducts };
