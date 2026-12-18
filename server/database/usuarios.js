const db = require("./db");

async function buscarUsuarioPorEmail(email) {
  const [results] = await db
    .promise()
    .query("SELECT * FROM usuarios WHERE email = ?", [email]);

    if (results.length === 0) {
        return null;
    }
    else{
        return results[0];
    }
}

async function buscarUsuarioPorId(id) {
  const [results] = await db
    .promise()
    .query('SELECT * FROM usuarios WHERE id = ?', [id]);

    if (results.length === 0) {
        return null;
    }
    else{
        return results[0];
    }
}

async function anadirUsuario(nombre, apellidos, email, hashedPassword) {
  const [result] = await db.promise().query(
    `INSERT INTO usuarios
      (nombre, apellidos, email, password, rol, fRegistro)
     VALUES (?, ?, ?, ?, ?, NOW())`,
    [nombre, apellidos, email, hashedPassword, "usuario"]
  );

  return result;
}

async function actualizarPswd(hashedPassword, id) {
  await db.promise().query(
      'UPDATE usuarios SET password = ? WHERE id = ?',
      [hashedPassword, id]
  );

}

async function actualizarFoto(id, nombreFoto) {
  await db.promise().query(
    "UPDATE usuarios SET foto = ? WHERE id = ?",
    [nombreFoto, id]
  );
}

async function eliminarFoto(id) {
  await db.promise().query(
    "UPDATE usuarios SET foto = NULL where id = ?", [id]
  );
}

async function actualizarUsuario(id, nombre, apellidos, email) {
  await db.promise().query(
    "UPDATE usuarios SET nombre = ?, apellidos = ?, email = ? where id = ?", 
    [nombre, apellidos, email, id]
  );
}

async function listarAdministradores() {
  const [results] = await db
    .promise()
    .query("SELECT * FROM usuarios WHERE rol = ?",
      ["Administrador"]
    );

    return results;
}

async function activarAdministrador(id) {
  await db
    .promise()
    .query("UPDATE usuarios SET estado = ? WHERE id = ?",
      ["Activo", id]
    );
}

async function desactivarAdministrador(id) {
  await db
    .promise()
    .query("UPDATE usuarios SET estado = ? WHERE id = ?",
      ["Desactivado", id]
    );
}

module.exports = { 
  buscarUsuarioPorEmail, 
  anadirUsuario, 
  buscarUsuarioPorId, 
  actualizarPswd, 
  actualizarFoto, 
  eliminarFoto, 
  actualizarUsuario,
  listarAdministradores,
  activarAdministrador,
  desactivarAdministrador
 };
