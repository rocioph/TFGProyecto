const express = require('express');
const router = express.Router();

const path = require('path');
const fs = require("fs"); //permite trabajar con archivos

const {verificarToken} = require("./verificarToken");
const { buscarUsuarioPorId, actualizarFoto, eliminarFoto, actualizarUsuario } = require("../database/usuarios");
const {almacenamiento, subirFoto} = require("./subirFoto");

/* path_join: 
    - junta varias partes de una ruta de carpetas y pone entre ellas el separador correcto
    
      - __dirname --> carpeta donde esta este archivo 
      - Después añade uploads y perfiles
      - ".." para movernos a server y salir de la carpeta routes
*/
const carpetaFotos = path.join(__dirname, "..", "uploads", "perfiles");

/* mkdirSync:
    - Crea carpeta si no existe
    - recursive: true --> crea las carpetas anteriores que falten
*/
fs.mkdirSync(carpetaFotos, { recursive: true });

router.get('/profile', verificarToken, async (req, res) => {

  try{

    const usuarioId = req.user.id; 

    const usuario = await buscarUsuarioPorId(usuarioId);

    return res.status(200).json({ user: usuario });

  }catch (error) {
    res.status(500).json({ message: "Error interno del servidor" });
  }

});

/* Recibe una foto, actualiza el perfil y elimina la anterior */
router.put(
  "/profile",
  verificarToken,
  subirFoto.single("fotoPerfil"), //comprobar que recibe un unico archivo y del tipo valido
  async (req, res) => {
    try {
      //Comprobar que recibio la foto 
      if (!req.file) {
        return res.status(400).json({
          message: "No se ha recibido ninguna foto",
        });
      }

      const usuarioActual = await buscarUsuarioPorId(req.user.id);

      //Si no existe el usuario, se borra la foto que acaba de subir y aviso de que el usuario  no existe
      if (!usuarioActual) {
        await fs.promises.unlink(req.file.path).catch(() => {});
        return res.status(404).json({
          message: "Usuario no encontrado",
        });
      }

      const fotoAnterior = usuarioActual.foto;

      // Guarda el nombre nuevo en la columna foto
      await actualizarFoto(req.user.id, req.file.filename);

      // Elimina la foto anterior cuando la base de datos ya apunta a la nueva.
      if (fotoAnterior && fotoAnterior !== req.file.filename) {
        const rutaFotoAnterior = path.join(
          carpetaFotos,
          path.basename(fotoAnterior)
        );

        try {
          await fs.promises.unlink(rutaFotoAnterior);
        } catch (error) {
          // Si el archivo ya no existe, no hace falta hacer nada.
          if (error.code !== "ENOENT") {
            console.error("No se pudo borrar la foto anterior:", error);
          }
        }
      }

      return res.status(200).json({
        foto: req.file.filename,
      });
    } catch (error) {
      // Si falla la actualización, intenta borrar el archivo nuevo que Multer guardó.
      if (req.file?.path) {
        await fs.promises.unlink(req.file.path).catch(() => {});
      }

      console.error("Error guardando la foto de perfil:", error);
      return res.status(500).json({
        message: "Error al guardar la foto",
      });
    }
  }
);

router.delete("/profile", verificarToken, async (req, res) => {
  try {
    const usuario = await buscarUsuarioPorId(req.user.id);

    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // Deja la columna foto en NULL
    await eliminarFoto(req.user.id);

    // Borra el archivo guardado en el servidor
    if (usuario.foto) {
      const rutaFoto = path.join(
      carpetaFotos,
      path.basename(usuario.foto)
      );

      try {
        await fs.promises.unlink(rutaFoto);
      } catch (error) {
        // Si el archivo ya no estaba, seguimos: la BD ya quedó actualizada.
        if (error.code !== "ENOENT") {
          throw error;
        }
      }
    }

      return res.status(200).json({ message: "Foto eliminada correctamente" });
    } catch (error) {
        console.error("Error eliminando la foto:", error);
        return res.status(500).json({ message: "Error al eliminar la foto" });
    }
});

router.patch("/profile", verificarToken, async (req, res) => {
  try {
    const usuario = await buscarUsuarioPorId(req.user.id);

    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    const nombre = req.body.nombre;
    const apellidos = req.body.apellidos;
    const email = req.body.email;
    
    if (typeof nombre !== "string" || !nombre.trim()) {
      return res.status(400).json({ message: "El nombre es obligatorio" });
    }

    await actualizarUsuario(req.user.id, nombre.trim(), apellidos.trim(), email.trim());

    return res.status(200).json({ message: "Perfil actualizado" });

  } catch (error) {
    console.error("Error actualizando el perfil:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
});

module.exports = router;
