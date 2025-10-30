import { initDB } from "./db.js";

const products = [
  { name: "Wireless Mouse", price: 799 },
  { name: "Mechanical Keyboard", price: 2999 },
  { name: "Gaming Headset", price: 1999 },
  { name: "USB-C Charger", price: 999 },
  { name: "Laptop Stand", price: 1499 },
  { name: "Bluetooth Speaker", price: 2499 },
];

const seed = async () => {
  const db = await initDB();

  for (const p of products) {
    await db.run("INSERT INTO products (name, price) VALUES (?, ?)", [
      p.name,
      p.price,
    ]);
  }

  console.log("✅ Seeded products!");
  process.exit(0);
};

seed();

