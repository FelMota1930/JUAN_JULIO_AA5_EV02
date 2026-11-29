const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware para permitir peticiones desde otros orígenes (como el front-end en Vite)
app.use(cors());

// Middleware para parsear cuerpos de petición en formato JSON
app.use(express.json());

// Ruta de prueba rápida para verificar que el servidor está activo
app.get('/', (req, res) => {
  res.json({ mensaje: 'Servicio web de autenticación activo.' });
});

// Registramos las rutas de autenticación bajo el prefijo /api/auth
app.use('/api/auth', authRoutes);

module.exports = app;