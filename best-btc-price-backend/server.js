import express from "express"; // <-- you missed this
import { app } from "./src/app.js";
import cors from "cors";
import { config } from "./src/config/index.js";
import priceRoutes from "./src/routes/price.routes.js";

const PORT = process.env.PORT || 8000;

// ✅ Apply middlewares *before* routes
app.use(cors({
  origin: config.CORS_ORIGIN || "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));
app.use(express.json());

// ✅ Health check
app.get("/", (req, res) => {
  res.json({ message: "BTC Price API is running 🚀" });
});

// ✅ Mount routes
app.use("/api/prices", priceRoutes);

// ✅ Catch-all 404
app.use((req, res) => {
  res.status(404).json({ error: "NOT_FOUND" });
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
