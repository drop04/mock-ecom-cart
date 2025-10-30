import { useEffect, useState } from "react";
import api from "../api";

export default function Cart({ onCheckout }) {
  const [cart, setCart] = useState({ items: [], total: 0 });

  const loadCart = async () => {
    const res = await api.get("/cart");
    setCart(res.data);
  };

  const removeItem = async (id) => {
    await api.delete(`/cart/${id}`);
    loadCart();
  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <div>
      <h3>🛒 Cart</h3>
      {cart.items.length === 0 && <p>No items in cart.</p>}
      {cart.items.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "250px",
            margin: "5px 0",
          }}
        >
          <span>
            {item.name} × {item.qty}
          </span>
          <button onClick={() => removeItem(item.id)}>❌</button>
        </div>
      ))}
      <h4>Total: ₹{cart.total}</h4>
      {cart.items.length > 0 && (
        <button onClick={() => onCheckout(cart.items)}>Checkout</button>
      )}
    </div>
  );
}

