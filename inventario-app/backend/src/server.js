require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db.config');

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/history', require('./routes/history.routes'));

// Error handler
app.use(require('./middlewares/error.middleware'));

// Iniciar servidor y sincronizar DB
const PORT = process.env.PORT || 3001;
sequelize.sync()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch(err => console.error('DB connection error:', err));
