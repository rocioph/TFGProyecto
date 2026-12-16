const multer = require("multer"); //recibe mi foto enviado mediante el FormData //recibe archivo que llega en una petición
const path = require("path");
const crypto = require("crypto");
const fs = require("fs"); //trabajar con archivos ya subidos al servidor

const carpetaFotos = path.join(__dirname, "..", "uploads", "perfiles");
fs.mkdirSync(carpetaFotos, { recursive: true });

//configura como Multer recibe y guarda la foto que envia React (cliente)
//le dice a Multer que guarde los archivos en el disco del servidor
//le esta diciendo a Multer --> Voy a guardar las fotos en el servidor, usa estas instrucciones
const almacenamiento = multer.diskStorage({

  /* ¿En que carpeta lo guarda?
      - req --> petición --> datos usuario
      - archivo --> archivo, en este caso, foto que acaba de llegar
      - callback --> responde a la pregunta
      - callback(null, carpetaFotos) --> No hay error, guardala en la carpeta "carpetaFotos"
  */
  destination: (req, archivo, callback) => {
    callback(null, carpetaFotos);
  },
  /* ¿Con que nombre lo guarda? */
  filename: (req, archivo, callback) => {
    /* Responde a la pregunta: 
        - mira el nombre original para conservar su extensión
        - Si se llamaba foto.png, guarda .png
        - path.extname(...) --> extrae extensión
        - archivo.originalname --> nombre original del archivo
        - .toLowerCase() --> convierte a minusculas
    */
    const extension = path.extname(archivo.originalname).toLowerCase();
    /* Le responde a Multer diciendo que no hay error, guardalo con este nombre
       Combina el id del usuario-identificador aleatorio.extensión
    */
    callback(null, `${req.user.id}-${crypto.randomUUID()}${extension}`);
  },
}); //Multer ejecuta estas instrucciones y guarda la foto en la carpeta correspondiente

//Configuración a la hora de subir la foto
const subirFoto = multer({
  //usar las reglas que acabamos de definir: carpeta y nombre
  storage: almacenamiento,
  //limita el tamaño a 5 MegaBytes
  limits: { fileSize: 5 * 1024 * 1024 },
  //Función para saber que archivos se aceptan
  fileFilter: (req, archivo, callback) => {
    const tiposPermitidos = ["image/jpeg", "image/png", "image/webp"];

    if (!tiposPermitidos.includes(archivo.mimetype)) {
      return callback(new Error("Sube una imagen JPG, PNG o WEBP."));
    }

    //si el tipo esta permitido, le indica a Multer que no hay error y que acepte el archivo
    callback(null, true);
  },
});

module.exports = {
    almacenamiento,
    subirFoto

};