const express = require('express');
const router = express.Router();

// Importamos los controladores de autenticación
const {
  registrarUsuario,
  iniciarSesion
} = require('../controllers/authController');

// Ruta POST para registrar un usuario: /api/auth/register
router.post('/register', registrarUsuario);

// Ruta POST para iniciar sesión: /api/auth/login
router.post('/login', iniciarSesion);

module.exports = router;