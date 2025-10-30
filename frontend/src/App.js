import { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CheckoutModal from "./components/CheckoutModal";
import api from "./api";

export default function App() {
  const [receipt, setReceipt] = useState(null);

  const addToCart = async (productId) => {
    await api.post("/cart", { productId, qty: 1 });
  };

  const handleCheckout = async (cartItems) => {
    const res = await api.post("/checkout", { cartItems });
    setReceipt(res.data);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>🛍️ Vibe Commerce</h2>
      <ProductList onAdd={addToCart} />
      <hr style={{ margin: "2rem 0" }} />
      <Cart onCheckout={handleCheckout} />
      <CheckoutModal receipt={receipt} onClose={() => setReceipt(null)} />
    </div>
  );
}

