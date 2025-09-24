import { Router } from "express";
import { ProductoController } from "../controller/productoContreoller";

export const createProductoRouter = () => {
  const productoRouter = Router();
  const productoController = new ProductoController();
  productoRouter.get("/", productoController.getProductos);
  productoRouter.post("/", productoController.crear);
  productoRouter.delete("/numPages", productoController.delete);

  return productoRouter;
};
