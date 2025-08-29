// src/services/api.js
const API_BASE = "http://localhost:8000/api/prices"; // backend url

export async function fetchExchanges() {
  const res = await fetch(`${API_BASE}/exchanges`);
  if (!res.ok) throw new Error("Failed to fetch exchanges");
  return res.json();
}

export async function fetchBestPrice() {
  const res = await fetch(`${API_BASE}/best`);
  if (!res.ok) throw new Error("Failed to fetch best price");
  return res.json();
}
