const express = require('express');
const cors = require('cors');

const path = require('path');
require("dotenv").config();

const authRouter = require("./routes/auth");
const pswdRouter = require("./routes/password");
const profileRouter = require("./routes/profile");
const superAdminRouter = require("./routes/administrador")

const db = require('./database/db');

const app = express();


app.use(express.json());

// CORS para React
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use("/api/auth", authRouter);
app.use("/api/pswd", pswdRouter);
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);
app.use("/api/me", profileRouter);
app.use("/api/me/profile", superAdminRouter);
















app.use("/img", express.static(path.join(process.cwd(), "img")));
app.get('/api/adoptar', async (req, res) => {

  try{
    
    // Consulta a la base de datos: animales en adopción (estado = 'disponible')
    const [rows] = await db
      .promise()
      .query("SELECT * FROM animales WHERE estado = 'disponible'");

     if (rows.length === 0) {
      return res.status(200).json([]); // Devuelve array vacío si no hay animales
    }

    // Mapea los datos y asegura ruta correcta a las fotos
    const animales = rows.map((a) => ({
      id: a.id,
      nombre: a.nombre,
      tipo: a.tipo,
      genero: a.genero,
      tamano: a.tamano,
      raza: a.raza,
      fechaNac: a.fechaNac,
      fecha_ingreso: a.fecha_ingreso,
      historia: a.historia,
      fotos: a.fotos, 
      enfermedades: a.enfermedades,
      vacunado: a.vacunado, 
      castrado: a.castrado,
      necesidades_especiales: a.necesidades_especiales,
      personalidad: a.personalidad,
      requisitos_adopcion: a.requisitos_adopcion,
      estado: a.estado, 
      motivo: a.motivo,
      fecha_estimada_disponibilidad: a.fecha_estimada_disponibilidad,
      solicitudes_adopcion: a.solicitudes_adopcion,
      color: a.color, 
      peso: a.peso,
      urgente: a.urgente,
      nivel_energia: a.nivel_energia,
      buen_ninos: a.buen_ninos,
      buen_gatos: a.buen_gatos,
      buen_perros: a.buen_perros, 
      apto_piso: a.apto_piso, 
      necesita_jardin: a.necesita_jardin
    }));

    res.status(200).json(animales);

  }catch (error) {
    console.error("❌ Error obteniendo animales:", error);
    res.status(500).json({ message: "Error al obtener los animales" });
  }

});


// ********************************************************************Ruta para ver los animales pendiente de adopcion********************************************************************//
app.get('/api/futuraAdopcion', async (req, res) => {

  try{
    
    // Consulta a la base de datos: animales en adopción (estado = 'futura_adopcion')
    const [rows] = await db
      .promise()
      .query("SELECT * FROM animales WHERE estado = 'futura_adopcion'");

     if (rows.length === 0) {
      return res.status(200).json([]); // Devuelve array vacío si no hay animales
    }

    // Mapea los datos y asegura ruta correcta a las fotos
    const animales = rows.map((a) => ({
      id: a.id,
      nombre: a.nombre,
      tipo: a.tipo,
      genero: a.genero,
      tamano: a.tamano,
      raza: a.raza,
      fechaNac: a.fechaNac,
      fecha_ingreso: a.fecha_ingreso,
      historia: a.historia,
      fotos: a.fotos, 
      enfermedades: a.enfermedades,
      vacunado: a.vacunado, 
      castrado: a.castrado,
      necesidades_especiales: a.necesidades_especiales,
      personalidad: a.personalidad,
      requisitos_adopcion: a.requisitos_adopcion,
      estado: a.estado, 
      motivo: a.motivo,
      fecha_estimada_disponibilidad: a.fecha_estimada_disponibilidad,
      solicitudes_adopcion: a.solicitudes_adopcion,
      color: a.color, 
      peso: a.peso,
      urgente: a.urgente,
      nivel_energia: a.nivel_energia,
      buen_ninos: a.buen_ninos,
      buen_gatos: a.buen_gatos,
      buen_perros: a.buen_perros, 
      apto_piso: a.apto_piso, 
      necesita_jardin: a.necesita_jardin
    }));

    res.status(200).json(animales);

  }catch (error) {
    console.error("❌ Error obteniendo animales:", error);
    res.status(500).json({ message: "Error al obtener los animales" });
  }

});


// ********************************************************************Ruta para masInfo********************************************************************//
//parametro dinamico :id que se captura en la ruta 
//req = objeto de la peticion HTTP
//res = obtejo para enciar la respuesta al cliente
app.get('/api/masInfo/:id', async (req, res) => {

  try{
    
    //extrae el valor del paramtro dinamico
    const {id} = req.params; 

    const [rows] = await db
      .promise()
      .query("SELECT * FROM animales WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Animal no encontrado" });
    }

    res.status(200).json(rows[0]);

  }catch (error) {
    console.error("❌ Error obteniendo los datos de los animales:", error);
    res.status(500).json({ message: "Error al obtener los datos de los animales" });
  }

});

// ********************************************************************Ruta para ver las actividades que se ofrecen para el voluntariado********************************************************************//
app.get('/api/voluntariado', async(req, res) => {

  try{

    const [rows] = await db
      .promise()
      .query("SELECT * FROM actividades WHERE activa is TRUE");

    res.status(200).json(rows);

  }catch(error){
    console.error("❌ Error obteniendo los datos de las actividades:", error);
    res.status(500).json({ message: "Error al obtener los datos de las actividades" });
  }

});

// ********************************************************************Ruta para calendario de voluntariado********************************************************************//
//consultar dias y horas disponibles según la actividad que el usuario eligió en el paso 1 
//parametro dinamico :actividadId que se captura en la ruta 
app.get('/api/voluntariado/turnos/:actividadId', async (req, res) => {

  try{
    
    //extrae el valor del paramtro dinamico
    const {actividadId} = req.params; 

    const queryTurno = `
        SELECT 
            t.id,
            t.fecha,
            t.hora,
            t.plazas AS plazasTotales,
            (t.plazas - COUNT(i.id)) AS plazasLibres
        FROM turnos_voluntariado t
        LEFT JOIN inscripciones_voluntariado i ON t.id = i.id_turno
        WHERE t.id_actividad = ?
        GROUP BY t.id
    `;

    const [rows] = await db
      .promise()
      .query(queryTurno, [actividadId]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No se encuentran fechas disponibles para esta actividad" });
    }

    res.status(200).json(rows);

  }catch (error) {
    console.error("❌ Error obteniendo las fechas disponibles de la actividad", error);
    res.status(500).json({ message: "Error al obtener las fechas disponibles de la actividad" });
  }

});

app.get('/api/voluntariado/inscripciones/:idTurno', async (req, res) => {

  try{
    
    //extrae el valor del paramtro dinamico
    const {idTurno} = req.params; 

    const [rows] = await db
      .promise()
      .query("SELECT COUNT(id_usuario) AS total_inscritos FROM inscripciones_voluntariado WHERE id_turno = ?", [idTurno]);

    const totalInscritos = rows[0]?.total_inscritos || 0;

    res.status(200).json(totalInscritos);

  }catch (error) {
    console.error("❌ Error obteniendo las inscripciones del turno especificado", error);
    res.status(500).json({ message: "Error al obtener las inscripciones del turno especificado" });
  }

});

app.post('/api/voluntariado/inscripciones', async (req, res) => {

  try{

    const { turnoId, usuarioId } = req.body;

    //1. Mirar que el usuario no existe en el turno
    const [results] = await db.promise().query('SELECT * FROM inscripciones_voluntariado WHERE id_turno = ? AND id_usuario = ?', [turnoId, usuarioId]);

    if(results.length > 0){
      return res.status(400).json({message: 'Ya estas inscrito en este turno de voluntariado, no te puedes volver a inscribir.'});
    }

    //2. Insertar el registro en la tabla inscripciones
    const queryInscripcion = "INSERT INTO inscripciones_voluntariado(id_turno, id_usuario) VALUES (?, ?)"
    await db.promise().query(queryInscripcion, [turnoId, usuarioId]);

    //3. Devuelve respuesta de éxito
    res.status(200).json({ message: "¡Inscripción realizada con éxito" });
    
  }catch(error){

    console.error("Error al inscribir el usuario en el turno", error);
    res.status(500).json({message: "Error al registrar la inscripción en la base de datos"});
  }
  
});





// Inicia el servidor
app.listen(5000, () => console.log('Servidor escuchando en http://localhost:5000'));
