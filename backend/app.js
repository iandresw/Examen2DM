import express from "express";
import cors from "cors";
import { sequelize } from "./config/database.js";
import { config } from "dotenv";
config({ path: "./src/.env" });
config();
const PORT = process.env.PORT || 5000;
import { Producto } from "./models/producto.js";

import { createProductoRouter } from "./routes/productoRoutes.js";

export const createApp = async () => {
  const app = express();
  app.use(cookieParser());
  app.use(express.json());
  app.use(cors());

  app.use("/productos", createProductoRouter());

  app.use((err, req, res, next) => {
    console.error("Error global", err.message);
    res.status(500).json({ message: "Error interno del servidor" });
  });
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
  await sequelize.authenticate();

  await Producto.sync({ force: false });

  console.log("Conexion establecida");
};
