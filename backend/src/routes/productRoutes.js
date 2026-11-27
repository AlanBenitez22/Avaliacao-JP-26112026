import { Router } from "express";
import { getProductById, getProducts } from "../controllers/productController.js";

export const productRoutes = Router();
productRoutes.get("/", getProducts);
productRoutes.get("/:id", getProductById);
