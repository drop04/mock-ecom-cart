import express from "express";
import cors from "cors";
import { initDB } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

const db = await initDB(); // Initialize database

// --- API ROUTES ---

// Get all products
app.get("/api/products", async (req, res) => {
  const products = await db.all("SELECT * FROM products");
  res.json(products);
});

// Get all cart items + total
app.get("/api/cart", async (req, res) => {
  const cartItems = await db.all(`
    SELECT c.id, p.name, p.price, c.qty, (p.price * c.qty) AS total
    FROM cart c
    JOIN products p ON c.productId = p.id
  `);
  const total = cartItems.reduce((sum, item) => sum + item.total, 0);
  res.json({ items: cartItems, total });
});

// Add item to cart
app.post("/api/cart", async (req, res) => {
  const { productId, qty } = req.body;
  await db.run("INSERT INTO cart (productId, qty) VALUES (?, ?)", [
    productId,
    qty,
  ]);
  res.json({ message: "Item added to cart" });
});

// Remove item from cart
app.delete("/api/cart/:id", async (req, res) => {
  await db.run("DELETE FROM cart WHERE id = ?", req.params.id);
  res.json({ message: "Item removed" });
});

// Mock checkout
app.post("/api/checkout", async (req, res) => {
  const { cartItems } = req.body;
  const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const timestamp = new Date().toISOString();
  await db.run("DELETE FROM cart"); // clear cart
  res.json({ message: "Checkout complete", total, timestamp });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

