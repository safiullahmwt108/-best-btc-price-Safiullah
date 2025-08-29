export const config = {
  PORT: process.env.PORT || 8000,
  DEFAULT_CURRENCY: (process.env.DEFAULT_CURRENCY || "GBP").toUpperCase(),
  REQUEST_TIMEOUT_MS: Number(process.env.REQUEST_TIMEOUT_MS || 3000),
  CORS_ORIGIN: process.env.CORS_ORIGIN || "*"
};

export const SUPPORTED_CURRENCIES = ["GBP", "EUR", "USD"];
