import { Router } from "express";
import { getHypedProductsToday } from "../controllers/productsController.js";

const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

apiRouter.get("/products/hyped-today", getHypedProductsToday);

export default apiRouter;
