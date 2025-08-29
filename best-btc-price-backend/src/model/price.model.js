// src/models/price.model.js
import mongoose from "mongoose";

const priceSchema = new mongoose.Schema(
  {
    exchange: { type: String, required: true },  // e.g., Binance, Coinbase
    symbol: { type: String, required: true },    // e.g., BTC/USDT
    price: { type: Number, required: true },     // current price
  },
  { timestamps: true }
);

const Price = mongoose.model("Price", priceSchema);

export default Price;
