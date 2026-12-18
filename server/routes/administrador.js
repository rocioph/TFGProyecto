const express = require('express');
const router = express.Router();

const {verificarToken} = require("./verificarToken");

const { listarAdministradores, activarAdministrador, desactivarAdministrador } = require("../database/usuarios");

router.get('/admin', verificarToken, async (req, res) => {

  try{

    const admins = await listarAdministradores();

    return res.status(200).json({ admin: admins });

  }catch (error) {
    res.status(500).json({ message: "Error interno del servidor" });
  }

});

router.patch('/admin', async (req, res) => {

  try{

    const id = req.body.administradorSeleccionado.id;
    
    if(req.body.accion === "activar")
    {
      await activarAdministrador(id);
    }
    else{
      await desactivarAdministrador(id);
    }

    const admins = await listarAdministradores();

    return res.status(200).json({ admin: admins });

  }catch (error) {
    res.status(500).json({ message: "Error interno del servidor" });
  }

});

module.exports = router;