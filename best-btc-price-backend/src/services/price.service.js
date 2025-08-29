import apiClient from "../utils/apiclient.js";
import { normalizeBlockchain, normalizeExmo } from "../utils/normalizer.js";

const SOURCES = {
  BLOCKCHAIN: "https://blockchain.info/ticker",
  EXMO: "https://api.exmo.com/v1.1/ticker"
};

function upstreamError() {
  const err = new Error("UPSTREAM_UNAVAILABLE");
  err.code = "UPSTREAM_UNAVAILABLE";
  return err;
}

export async function getExchanges(currency = "GBP") {
  const [blockchainRes, exmoRes] = await Promise.allSettled([
    apiClient.get(SOURCES.BLOCKCHAIN),
    apiClient.get(SOURCES.EXMO)
  ]);

  const results = [];

  if (blockchainRes.status === "fulfilled") {
    const normalized = normalizeBlockchain(blockchainRes.value.data, currency);
    if (normalized) results.push(normalized);
  }

  if (exmoRes.status === "fulfilled") {
    const normalized = normalizeExmo(exmoRes.value.data, currency);
    if (normalized) results.push(normalized);
  }

  if (results.length === 0) throw upstreamError();

  // Sort highest price first
  results.sort((a, b) => b.price - a.price);

  return results;
}

export async function getBestPrice(currency = "GBP") {
  const list = await getExchanges(currency);
  return list[0]; // top price
}
