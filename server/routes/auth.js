const express = require('express');
const router = express.Router();

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const axios = require("axios");

const { buscarUsuarioPorEmail, anadirUsuario } = require("../database/usuarios");

const JWT_SECRET = process.env.JWT_SECRET;
const SECRET_RECAPTCHA = process.env.RECAPTCHA_SECRET;

router.post('/login', async (req, res) => {

  const { email, password, recaptchaToken } = req.body;

  // Validar campos
  if (!email || !password || !recaptchaToken) {
    return res.status(400).json({ message: 'Faltan campos obligatorios' });
  }

  try {

    const googleRes = await axios.post(
      `https://www.google.com/recaptcha/api/siteverify?secret=${SECRET_RECAPTCHA}&response=${recaptchaToken}`
    );

    if (!googleRes.data.success) {
      return res.status(400).json({ 
        message: 'No se pudo verificar reCAPTCHA',
        errors: googleRes.data['error-codes'] || []
      });
    }

    const user = await buscarUsuarioPorEmail(email);

    if (!user) {
        return res.status(401).json({ message: "Email o contraseña incorrectos" });
    }

    //Comparar contraseñas
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Email o contraseña incorrectos" });
    }

    //Generar token
    const token = jwt.sign(
      { id: user.id, email: user.email, rol: user.rol, type: "session" },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    //Responder al frontend
    res.status(200).json({
      message: "Login exitoso",
      token,
      user: {
        id: user.id,
        rol: user.rol
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Error interno en el servidor" });
  }

});

router.post('/register', async (req, res) => {

  const { nombre, apellidos, email, password } = req.body;

  // Validar campos obligatorios
  if (!nombre || !apellidos || !email || !password) {
    return res.status(400).json({ message: "Faltan campos obligatorios" });
  }

  try {
    // Verificar que no exista el email
    const user = await buscarUsuarioPorEmail(email);

    if(user)
    {
      return res.status(409).json({ message: 'Email ya en uso' });
    }

    // Hash de la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await anadirUsuario(nombre, apellidos, email, hashedPassword);
    
    const token = jwt.sign(
      { id: result.insertId, email, rol: "usuario", type: "session" },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: "Registro exitoso",
      token,
      user: {
        rol: "usuario",
      },
    });

  } catch (error) {
    res.status(500).json({ message: "Error interno en el servidor" });
  }
});

module.exports = router;
