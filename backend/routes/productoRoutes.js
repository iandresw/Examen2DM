import { Router } from "express";
import { ProductoController } from "../controller/productoContreoller.js";

export const createProductoRouter = () => {
  const productoRouter = Router();
  const productoController = new ProductoController();
  productoRouter.get("/", productoController.getProductos);
  productoRouter.post("/", productoController.crear);
  productoRouter.delete("/:id", productoController.delete);

  return productoRouter;
};
