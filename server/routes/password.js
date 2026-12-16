const express = require('express');
const router = express.Router();

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const { buscarUsuarioPorEmail, buscarUsuarioPorId, actualizarPswd } = require("../database/usuarios");
const { sendMail, generateRegistrationEmail } = require('./sendEmail');

const JWT_SECRET = process.env.JWT_SECRET;

// ********************************************************************Ruta para solicitar el cambio de contraseña********************************************************************//
router.post('/recoverPassword', async (req, res) => {

  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Falta el email' });
  }

  try {

    const user = await buscarUsuarioPorEmail(email);

    if(!user)
    {
        return res.status(401).json({ message: "No existe ningun usuario con ese email" });
    }

    //generar token de recuperacion
    const recoveryToken = jwt.sign(
        { id: user.id, email, type:  'password_recovery'},
        JWT_SECRET,
        { expiresIn: '1h' }
    );

  // Enviar email con el token de recuperación CORREGIDO
    const recoveryLink = `http://localhost:3000/changePassword?token=${recoveryToken}`;

    const html = generateRegistrationEmail(
        "Recuperar contraseña",
        "Hemos recibido una solicitud para cambiar tu contraseña. Haz clic en el botón para establecer una nueva. Si no solicitaste este cambio, puedes ignorar este mensaje.",
        "CAMBIAR CONTRASEÑA",
        recoveryLink
    );

    // 3. Enviar el email
    await sendMail(email, "Recuperar contraseña", html);

    return res.status(200).json({ message: "Correo enviado correctamente " });

  } catch (error) {
    return res.status(500).json({ message: "Error enviando el correo" });
  }

});


// ********************************************************************Ruta para cambiar la contraseña********************************************************************//
router.post('/changePassword', async (req, res) => {

  const { pass, passConfirmed, token} = req.body;

  // Validar campos obligatorios
  if (!pass || !passConfirmed || !token) {
    return res.status(400).json({ message: 'Faltan datos obligatorios' });
  }

  if(pass !== passConfirmed)
  {
    return res.status(400).json({ message: "Las contraseñas no coinciden" });
  }

  try{
    // Verificar y decodificar el token
    const decoded = jwt.verify(token, JWT_SECRET);
    
    if (decoded.type !== "password_recovery") {
        return res.status(401).json({ message: "Token no válido para recuperar contraseña" });
    }

    // Hash de la contraseña
    const hashedPassword = await bcrypt.hash(pass, 10);

    const userResults = await buscarUsuarioPorId(decoded.id);

    // Actualizar la contraseña en la base de datos
    await actualizarPswd(hashedPassword, userResults.id);

    res.status(200).json({ 
      message: 'Contraseña cambiada exitosamente',
      success: true 
    });

  }catch (error) {
    console.error('Error cambiando contraseña:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Token inválido' });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'El token ha expirado' });
    }
    
    res.status(500).json({ message: 'Error del servidor al cambiar la contraseña' });
  }
});

module.exports = router;