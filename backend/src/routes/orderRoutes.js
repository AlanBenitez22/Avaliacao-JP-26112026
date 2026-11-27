import { Router } from "express";
import {
  deleteOrderById, getOrderById, getOrders, getOrdersSummary,
  patchOrderStatus, postOrder, putOrder,
} from "../controllers/orderController.js";

export const orderRoutes = Router();
orderRoutes.get("/summary", getOrdersSummary);
orderRoutes.get("/", getOrders);
orderRoutes.post("/", postOrder);
orderRoutes.get("/:id", getOrderById);
orderRoutes.put("/:id", putOrder);
orderRoutes.patch("/:id/status", patchOrderStatus);
orderRoutes.delete("/:id", deleteOrderById);
