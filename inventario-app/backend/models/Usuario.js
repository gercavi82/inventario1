const db = require('../config/db');

const Usuario = {};

// Obtener todos los usuarios
Usuario.getAll = (callback) => {
  const sql = 'SELECT id, nombre, email, rol FROM usuarios';
  db.query(sql, callback);
};

// Obtener usuario por ID
Usuario.getById = (id, callback) => {
  const sql = 'SELECT id, nombre, email, rol FROM usuarios WHERE id = ?';
  db.query(sql, [id], callback);
};

// Obtener usuario por email (para login)
Usuario.getByEmail = (email, callback) => {
  const sql = 'SELECT * FROM usuarios WHERE email = ?';
  db.query(sql, [email], callback);
};

// Crear usuario
Usuario.create = (usuario, callback) => {
  const sql = 'INSERT INTO usuarios (nombre, email, contraseña, rol) VALUES (?, ?, ?, ?)';
  db.query(sql, [usuario.nombre, usuario.email, usuario.contraseña, usuario.rol || 'usuario'], callback);
};

// Actualizar rol
Usuario.updateRol = (id, rol, callback) => {
  const sql = 'UPDATE usuarios SET rol = ? WHERE id = ?';
  db.query(sql, [rol, id], callback);
};

// Eliminar usuario
Usuario.delete = (id, callback) => {
  const sql = 'DELETE FROM usuarios WHERE id = ?';
  db.query(sql, [id], callback);
};

module.exports = Usuario;
