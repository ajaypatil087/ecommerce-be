import { Router } from "express";
import { createProduct, deleteProduct, getProductById, getProducts, searchProducts, updateProduct } from "../services";
import { authMiddleware, traceRoute, adminMiddleware } from "../middlewares";

const productsRouter = Router();

productsRouter.get("/search", [traceRoute("product.search"), authMiddleware], searchProducts);
productsRouter.patch("/:id", [traceRoute("product.update"), authMiddleware, adminMiddleware], updateProduct);
productsRouter.get("/:id", [traceRoute("product.get_by_id"), authMiddleware], getProductById);
productsRouter.get("/", [traceRoute("product.list"), authMiddleware], getProducts);
productsRouter.post("/", [traceRoute("product.create"), authMiddleware, adminMiddleware], createProduct);
productsRouter.delete("/:id", [traceRoute("product.delete"), authMiddleware, adminMiddleware], deleteProduct);

export default productsRouter;
