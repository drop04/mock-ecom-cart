export default function CheckoutModal({ receipt, onClose }) {
  if (!receipt) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ background: "white", padding: "2rem", borderRadius: "8px" }}>
        <h3>✅ Checkout Successful!</h3>
        <p>Total: ₹{receipt.total}</p>
        <p>Timestamp: {new Date(receipt.timestamp).toLocaleString()}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

