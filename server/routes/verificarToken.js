const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

//comprueba el token de sesión antes de dejar que una petición continue
//req --> petición que llega
//res --> respuesta que envias
//next --> la función que permite continuar 
const verificarToken = (req, res, next) => {

  //lee la cabecera authorization de la petición
  //Authorization: Bearer el_token
  const autorizacion = req.headers.authorization;

  if (!autorizacion || !autorizacion.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Falta el token de autenticación",
    });
  }

  //split divide un texto cada vez que encuentra un espacio
  //Authorization: Bearer el_token --> Bearer abc123
  //Split --> ["Bearer", "abc123"]
  const partes = autorizacion.split(" ");
  const token = partes[1];

  if (!token) {
    return res.status(401).json({ message: "Falta el token de autenticación" });
  }

  try {
    //jwt.verify --> comprueba el token usando jwt_secret
    //si es valido, devuelve los datos que guardaste al crearlo
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido o caducado" });
  }
}

module.exports = {
    verificarToken
};
