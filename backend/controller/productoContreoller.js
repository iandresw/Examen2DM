export class AuthController {
  constructor({ usuarioModel }) {
    this.usuarioModel = usuarioModel;
  }

  getUser = async (req, res) => {
    try {
      const producto = await this.usuarioModel.findOne({
        where: { UsuarioCod: req.user.UsuarioCod },
      });
      if (!usuario) {
        return res.status(403).json({ mensaje: "Token invalido o expirado" });
      }
      res.json({ usuario });
    } catch (error) {
      console.error(error);
      return res
        .status(403)
        .json({ mensaje: "Token invalido o expirado", error: error });
    }
  };

  register = async (req, res, next) => {
    try {
      const { UsuarioCod, UsuarioPass, UsuarioNombre, Identidad } = req.body;
      if (!UsuarioCod || !UsuarioPass || !UsuarioNombre || !Identidad) {
        return res.status(400).json({ message: "Campos requeridos" });
      }
      const usuario = await this.usuarioModel.findOne({
        where: { UsuarioCod: UsuarioCod },
      });
      if (usuario !== null) {
        return res.status(401).json({ message: "Usuario ya existe" });
      }
      const satlRound = "M1";
      const contrasenia = ms_encrypt(UsuarioPass, satlRound);
      const new_usuario = await this.usuarioModel.create(
        (UsuarioCod = UsuarioCod),
        (UsuarioPass = contrasenia),
        (UsuarioNombre = UsuarioNombre),
        (Identidad = Identidad)
      );
      const token = await jwt.sign(
        { Correo: new_usuario.UsuarioCod, Nombres: new_usuario.UsuarioNombre },
        process.env.JWT_SECRET,
        {
          expiresIn: "1h",
        }
      );
      res.status(200).json({ token: token, usuario: new_usuario });
    } catch (error) {
      res
        .status(500)
        .json({ message: `error al registar Usuario ${error.message}` });
    }
  };

  delete = async (req, res) => {
    try {
      const { UsuarioCod } = req.params;
      const result = await this.usuarioModel.destroy({
        where: { UsuarioCod: UsuarioCod },
      });

      if (result === 0) {
        return res.status(404).json({
          message: `Error al eliminar usuario, usuario no encontrado`,
        });
      }

      return res.status(204).send(); // ✅ Enviar la respuesta vacía correctamente
    } catch (error) {
      return res.status(500).json({
        message: `Error al eliminar usuario: ${error.message}`,
      });
    }
  };

  getAll = async (req, res, next) => {
    try {
      const usuarios = await this.usuarioModel.findAll();

      if (!usuarios || usuarios.length === 0) {
        return res.status(404).json({ message: "Usuarios No encontrados" });
      }
      res.status(200).json({ mensaje: "Usuarios encontrados", usuarios });
    } catch (error) {
      next(error);
    }
  };
}
