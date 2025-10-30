import sqlite3 from "sqlite3";
import { open } from "sqlite";

// Function to initialize the database and tables
export async function initDB() {
  // Open connection to the database file (creates it if not exists)
  const db = await open({
    filename: "./data.db",
    driver: sqlite3.Database,
  });

  // Create products table if it doesn't exist
  await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NOT NULL
    )
  `);

  // Create cart table if it doesn't exist
  await db.exec(`
    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER,
      qty INTEGER,
      FOREIGN KEY(productId) REFERENCES products(id)
    )
  `);

  // Seed mock products if table is empty
  const rowCount = await db.get("SELECT COUNT(*) as count FROM products");
  if (rowCount.count === 0) {
    const sampleProducts = [
      ["T-Shirt", 499],
      ["Jeans", 999],
      ["Sneakers", 1799],
      ["Cap", 299],
      ["Backpack", 799],
      ["Watch", 1499],
    ];
    for (const [name, price] of sampleProducts) {
      await db.run("INSERT INTO products (name, price) VALUES (?, ?)", [
        name,
        price,
      ]);
    }
    console.log("✅ Sample products inserted!");
  }

  console.log("📦 Database initialized successfully");
  return db;
}

