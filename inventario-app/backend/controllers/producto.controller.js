const db = require('../config/db');

// Obtener todos los productos
exports.obtenerProductos = (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Crear nuevo producto
exports.crearProducto = (req, res) => {
  const { nombre, categoria, stock, precio } = req.body;
  if (!nombre || !categoria || !stock || !precio) {
    return res.status(400).json({ message: "Todos los campos son obligatorios" });
  }

  const query = 'INSERT INTO productos (nombre, categoria, stock, precio) VALUES (?, ?, ?, ?)';
  db.query(query, [nombre, categoria, stock, precio], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Producto creado exitosamente" });
  });
};

// Actualizar producto por ID
exports.actualizarProducto = (req, res) => {
  const { id } = req.params;
  const { nombre, categoria, stock, precio } = req.body;

  const query = `
    UPDATE productos SET nombre = ?, categoria = ?, stock = ?, precio = ?
    WHERE id = ?
  `;

  db.query(query, [nombre, categoria, stock, precio, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Producto actualizado exitosamente" });
  });
};

// Eliminar producto por ID
exports.eliminarProducto = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM productos WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Producto eliminado exitosamente" });
  });
};
