# 🛒 MiniMart — Full-Stack E-Commerce App

A modern, professional-looking e-commerce website built as a college project using **React + Vite**, **Node.js + Express**, **MongoDB**, and **Tailwind CSS**.

---

## 📸 Features

| Feature | Details |
|---|---|
| 🏠 Home Page | Hero banner, product grid, category filters, search |
| 🔍 Search | Live search by product name via query param |
| 📦 Product Page | Full details, quantity selector, add to cart |
| 🛒 Cart | Add/remove/update quantities, order summary |
| 💳 Checkout | Shipping form with validation, mock payment |
| ✅ Order Success | Animated confirmation with order timeline |
| 📱 Responsive | Works on mobile, tablet, and desktop |

---

## 🗂 Project Structure

```
minimart/
├── server/                  # Node.js + Express backend
│   ├── models/
│   │   ├── Product.js       # Mongoose product schema
│   │   └── Cart.js          # Mongoose cart schema (session-based)
│   ├── routes/
│   │   ├── products.js      # GET /api/products, /api/products/:id
│   │   └── cart.js          # GET/POST/PUT/DELETE /api/cart/:sessionId
│   ├── seed.js              # 12 sample products (auto-runs on first start)
│   ├── index.js             # Express app entry point
│   ├── .env.example
│   └── package.json
│
└── client/                  # React + Vite frontend
    ├── src/
    │   ├── api.js           # Axios API helpers
    │   ├── App.jsx          # Route definitions
    │   ├── main.jsx         # React entry point
    │   ├── index.css        # Tailwind + custom styles
    │   ├── context/
    │   │   └── CartContext.jsx   # Global cart state
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ProductCard.jsx
    │   │   ├── StarRating.jsx
    │   │   └── SkeletonCard.jsx
    │   └── pages/
    │       ├── HomePage.jsx
    │       ├── ProductPage.jsx
    │       ├── CartPage.jsx
    │       ├── CheckoutPage.jsx
    │       └── OrderSuccessPage.jsx
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── .env.example
    └── package.json
```

---

## 🚀 Setup & Running

### Prerequisites
- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

---

### 1. Clone / extract the project

```bash
cd minimart
```

---

### 2. Set up the Backend

```bash
cd server

# Install dependencies
npm install

# Copy env file and fill in your MongoDB URI
cp .env.example .env
```

Edit `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/minimart
CLIENT_URL=http://localhost:5173
```

Start the server:
```bash
npm run dev
```

✅ The server starts on **http://localhost:5000**  
✅ On first run, 12 sample products are automatically seeded into MongoDB.

---

### 3. Set up the Frontend

Open a **new terminal**:

```bash
cd client

# Install dependencies
npm install

# Copy env file (optional — Vite proxy handles /api automatically)
cp .env.example .env
```

Start the dev server:
```bash
npm run dev
```

✅ The app opens at **http://localhost:5173**

---

## 🔌 API Endpoints

### Products
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products (supports `?search=` and `?category=`) |
| GET | `/api/products/categories` | Get distinct category list |
| GET | `/api/products/:id` | Get single product |

### Cart (session-based, no login needed)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cart/:sessionId` | Fetch cart for session |
| POST | `/api/cart/:sessionId/add` | Add item `{ productId, quantity }` |
| PUT | `/api/cart/:sessionId/update` | Update quantity `{ productId, quantity }` |
| DELETE | `/api/cart/:sessionId/remove/:productId` | Remove item |
| DELETE | `/api/cart/:sessionId/clear` | Clear entire cart |

---

## 🎨 Design Choices

- **Color scheme:** Forest green (`#2a7a2a`) with clean white surfaces
- **Typography:** Playfair Display (headings) + Inter (body)
- **No Redux:** Cart state managed with React Context + `useContext`
- **No auth:** Cart uses a randomly-generated `sessionId` stored in `localStorage`
- **Skeleton loaders** instead of spinners for better perceived performance
- **Hover animations** on product cards and buttons

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend | Node.js, Express 4 |
| Database | MongoDB + Mongoose |
| HTTP Client | Axios |

---

## 📝 Notes

- No real payment gateway is integrated (demo card is pre-filled)
- No user authentication required
- Products are seeded automatically on first server start
- To re-seed: drop the `products` collection in MongoDB and restart the server
