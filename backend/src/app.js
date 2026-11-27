import express from "express";
import cors from "cors";
import { productRoutes } from "./routes/productRoutes.js";
import { orderRoutes } from "./routes/orderRoutes.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

export const app = express();

const origins = (process.env.CORS_ORIGINS || "http://localhost:5173").split(",").map(value => value.trim()).filter(Boolean);
app.use(cors({ origin: origins.length ? origins : true, credentials: false }));
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use(notFound);
app.use(errorHandler);
