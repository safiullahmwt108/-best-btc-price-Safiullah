// src/utils/normalizers.js

// Normalize Blockchain.info API response
export function normalizeBlockchain(data, currency) {
  if (!data || !data[currency]) return null;

  return {
    exchange: "Blockchain",
    currency,
    price: data[currency].last
  };
}

// Normalize Exmo API response
export function normalizeExmo(data, currency) {
  const pair = `BTC_${currency}`;
  if (!data || !data[pair]) return null;

  return {
    exchange: "Exmo",
    currency,
    price: parseFloat(data[pair].last_trade)
  };
}
