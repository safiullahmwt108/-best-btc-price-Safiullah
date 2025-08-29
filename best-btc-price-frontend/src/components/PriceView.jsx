// src/components/PriceViewer.jsx
import { useState } from "react";
import { fetchExchanges, fetchBestPrice } from "../services/api";

export default function PriceViewer() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  async function handleExchanges() {
    try {
      setError("");
      const result = await fetchExchanges();
      setData(result);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleBestPrice() {
    try {
      setError("");
      const result = await fetchBestPrice();
      setData(result);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>💰 Best BTC Price</h1>
      <div style={{ margin: "1rem" }}>
        <button onClick={handleExchanges}>Show All Exchanges</button>
        <button onClick={handleBestPrice} style={{ marginLeft: "1rem" }}>
          Show Best Price
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <pre style={{ textAlign: "left", margin: "1rem auto", maxWidth: "600px", background: "#f4f4f4", padding: "1rem", borderRadius: "8px" }}>
        {data ? JSON.stringify(data, null, 2) : "No data yet"}
      </pre>
    </div>
  );
}
