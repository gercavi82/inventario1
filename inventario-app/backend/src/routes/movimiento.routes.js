const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/movimiento.controller');
const { verificarToken } = require('../middlewares/auth.middleware');

// Rutas para movimientos
router.get('/', verificarToken, ctrl.obtenerMovimientos);
router.post('/', verificarToken, ctrl.crearMovimiento);

module.exports = router;
