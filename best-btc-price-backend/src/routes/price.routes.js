import { Router } from "express";
import {
  getExchangesHandler,
  getBestPriceHandler
} from "../controllers/price.controller.js";

const router = Router();

router.get("/exchanges", getExchangesHandler);
router.get("/best", getBestPriceHandler);

export default router;
