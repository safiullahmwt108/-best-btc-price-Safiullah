import axios from "axios";
import { config } from "../config/index.js";

const apiClient = axios.create({
  timeout: config.REQUEST_TIMEOUT_MS,
  headers: {
    "User-Agent": "best-btc-price/1.0 (+https://example.com)"
  },
  // followRedirects is true by default; keeping minimal config
});

export default apiClient;
