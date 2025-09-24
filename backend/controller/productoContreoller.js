import { Producto } from "../models/producto.js";
export class ProductoController {
  constructor() {
    this.producto = Producto;
  }

  getProductos = async (req, res) => {
    try {
      const productos = await this.producto.findAll();
      if (!productos) {
        return res.status(403).json("No Hay productos");
      }
      res.json(productos);
    } catch (error) {
      console.error(error);
      return res
        .status(403)
        .json({ mensaje: "Error traer produtos", error: error });
    }
  };

  crear = async (req, res, next) => {
    try {
      const { nombre, descripcion, precio, estado, categoria, foto } = req.body;
      if (
        !nombre ||
        !descripcion ||
        !precio ||
        !estado ||
        !categoria ||
        !foto
      ) {
        return res.status(400).json({ message: "Campos requeridos" });
      }
      const producto = await this.producto.findOne({
        where: { nombre: nombre },
      });
      if (producto !== null) {
        return res.status(401).json({ message: "producto ya existe" });
      }

      const new_producto = await this.producto.create(
        nombre,
        descripcion,
        precio,
        estado,
        categoria,
        foto
      );

      res.status(200).json({ producto: new_producto });
    } catch (error) {
      res
        .status(500)
        .json({ message: `error al registar producto ${error.message}` });
    }
  };

  delete = async (req, res) => {
    try {
      const { nombre } = req.params;
      const result = await this.producto.destroy({
        where: { nombre: nombre },
      });

      if (result === 0) {
        return res.status(404).json({
          message: `Error al eliminar producto, producto no encontrado`,
        });
      }

      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({
        message: `Error al eliminar producto: ${error.message}`,
      });
    }
  };
}
