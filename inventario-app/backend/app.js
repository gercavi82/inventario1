const express = require('express');
const cors = require('cors');
const app = express();

require('dotenv').config();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/productos', require('./routes/producto.routes'));
app.use('/api/movimientos', require('./routes/movimiento.routes'));
app.use('/api/auth', require('./routes/auth.routes'));

module.exports = app;
