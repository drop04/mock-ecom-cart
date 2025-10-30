import { useEffect, useState } from "react";
import api from "../api";

export default function ProductList({ onAdd }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ccc",
            padding: "1rem",
            width: "150px",
            textAlign: "center",
          }}
        >
          <h4>{p.name}</h4>
          <p>₹{p.price}</p>
          <button onClick={() => onAdd(p.id)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

