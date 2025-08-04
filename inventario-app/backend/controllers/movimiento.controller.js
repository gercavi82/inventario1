const db = require('../config/db');

// Obtener historial completo de movimientos
exports.obtenerMovimientos = (req, res) => {
  const sql = `
    SELECT m.id, m.tipo, m.cantidad, m.fecha,
           p.nombre AS producto, u.nombre AS usuario
    FROM movimientos m
    JOIN productos p ON m.producto_id = p.id
    JOIN usuarios u ON m.usuario_id = u.id
    ORDER BY m.fecha DESC
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

// Registrar nuevo movimiento (entrada o salida)
exports.crearMovimiento = (req, res) => {
  const { tipo, producto_id, cantidad, usuario_id } = req.body;

  if (!tipo || !producto_id || !cantidad || !usuario_id) {
    return res.status(400).json({ message: "Todos los campos son obligatorios" });
  }

  // Verificar stock si es salida
  if (tipo === 'salida') {
    const stockQuery = 'SELECT stock FROM productos WHERE id = ?';
    db.query(stockQuery, [producto_id], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      const stockActual = result[0]?.stock || 0;
      if (stockActual < cantidad) {
        return res.status(400).json({ message: "Stock insuficiente para salida" });
      }

      return registrarMovimiento(tipo, producto_id, cantidad, usuario_id, res);
    });
  } else {
    // Si es entrada, registrar directamente
    return registrarMovimiento(tipo, producto_id, cantidad, usuario_id, res);
  }
};

// Función reutilizable para registrar movimiento y actualizar stock
function registrarMovimiento(tipo, producto_id, cantidad, usuario_id, res) {
  const operacionStock = tipo === 'entrada' ? '+' : '-';

  const actualizarStockQuery = `
    UPDATE productos SET stock = stock ${operacionStock} ? WHERE id = ?
  `;

  db.query(actualizarStockQuery, [cantidad, producto_id], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    const insertarMovimientoQuery = `
      INSERT INTO movimientos (tipo, producto_id, cantidad, usuario_id)
      VALUES (?, ?, ?, ?)
    `;

    db.query(insertarMovimientoQuery, [tipo, producto_id, cantidad, usuario_id], (err2) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.status(201).json({ message: "Movimiento registrado correctamente" });
    });
  });
}
