import {
  getExchanges,
  getBestPrice
} from "../services/price.service.js";
import { SUPPORTED_CURRENCIES } from "../config/index.js";


function pickCurrency(req) {
  const c = (req.query.currency || "").toUpperCase();
  if (!c) return null;
  return SUPPORTED_CURRENCIES.includes(c) ? c : null;
}

export async function getExchangesHandler(req, res) {
  try {
    const currency = pickCurrency(req) || "GBP";
    if (!SUPPORTED_CURRENCIES.includes(currency)) {
      return res.status(400).json({ error: "UNSUPPORTED_CURRENCY", supported: SUPPORTED_CURRENCIES });
    }

    const data = await getExchanges(currency);
    return res.json(data);
  } catch (e) {
    if (e?.code === "UPSTREAM_UNAVAILABLE") {
      return res.status(502).json({ error: "UPSTREAM_UNAVAILABLE" });
    }
    return res.status(500).json({ error: "INTERNAL_ERROR" });
  }
}

export async function getBestPriceHandler(req, res) {
  try {
    const currency = pickCurrency(req) || "GBP";
    if (!SUPPORTED_CURRENCIES.includes(currency)) {
      return res.status(400).json({ error: "UNSUPPORTED_CURRENCY", supported: SUPPORTED_CURRENCIES });
    }

    const best = await getBestPrice(currency);
    return res.json(best);
  } catch (e) {
    if (e?.code === "UPSTREAM_UNAVAILABLE") {
      return res.status(502).json({ error: "UPSTREAM_UNAVAILABLE" });
    }
    return res.status(500).json({ error: "INTERNAL_ERROR" });
  }
}
