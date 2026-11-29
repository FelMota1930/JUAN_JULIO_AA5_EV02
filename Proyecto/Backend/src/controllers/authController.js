// Importamos bcryptjs para hashear y verificar contraseñas de forma segura
const bcrypt = require('bcryptjs');

// Arreglo temporal en memoria para almacenar los usuarios registrados
// Estructura de cada usuario: { id, usuario, passwordHash }
const usuarios = [];

/**
 * Controlador para registrar un nuevo usuario.
 * Espera recibir en req.body: { usuario, password }
 */
const registrarUsuario = async (req, res) => {
  try {
    const { usuario, password } = req.body;

    // Validamos que lleguen ambos campos
    if (!usuario || !password) {
      return res.status(400).json({
        autenticado: false,
        mensaje: 'Error: debe proporcionar un usuario y una contraseña.'
      });
    }

    // Verificamos si el nombre de usuario ya existe
    const usuarioExistente = usuarios.find(
      (u) => u.usuario.toLowerCase() === usuario.toLowerCase()
    );

    if (usuarioExistente) {
      return res.status(409).json({
        autenticado: false,
        mensaje: 'Error: el nombre de usuario ya se encuentra registrado.'
      });
    }

    // Generamos el hash de la contraseña antes de guardarla (nunca en texto plano)
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Creamos y guardamos el nuevo usuario
    const nuevoUsuario = {
      id: usuarios.length + 1,
      usuario: usuario.trim(),
      passwordHash
    };

    usuarios.push(nuevoUsuario);

    // Respondemos con estado 201 (Creado)
    return res.status(201).json({
      autenticado: true,
      mensaje: 'Usuario registrado satisfactoriamente.',
      usuario: nuevoUsuario.usuario
    });
  } catch (error) {
    console.error('Error en registrarUsuario:', error);
    return res.status(500).json({
      autenticado: false,
      mensaje: 'Error interno del servidor al registrar el usuario.'
    });
  }
};

/**
 * Controlador para iniciar sesión (autenticación).
 * Espera recibir en req.body: { usuario, password }
 */
const iniciarSesion = async (req, res) => {
  try {
    const { usuario, password } = req.body;

    // Validamos que se envíen usuario y contraseña
    if (!usuario || !password) {
      return res.status(400).json({
        autenticado: false,
        mensaje: 'Error en la autenticación: ingrese usuario y contraseña.'
      });
    }

    // Buscamos al usuario registrado
    const usuarioEncontrado = usuarios.find(
      (u) => u.usuario.toLowerCase() === usuario.toLowerCase()
    );

    // Si el usuario no existe, devolvemos error de autenticación
    if (!usuarioEncontrado) {
      return res.status(401).json({
        autenticado: false,
        mensaje: 'Error en la autenticación: usuario o contraseña incorrectos.'
      });
    }

    // Comparamos la contraseña ingresada con el hash almacenado
    const passwordValida = await bcrypt.compare(
      password,
      usuarioEncontrado.passwordHash
    );

    // Si la contraseña no coincide, devolvemos error de autenticación
    if (!passwordValida) {
      return res.status(401).json({
        autenticado: false,
        mensaje: 'Error en la autenticación: usuario o contraseña incorrectos.'
      });
    }

    // Si todo es correcto, devolvemos mensaje de autenticación satisfactoria
    return res.status(200).json({
      autenticado: true,
      mensaje: 'Autenticación satisfactoria.',
      usuario: usuarioEncontrado.usuario
    });
  } catch (error) {
    console.error('Error en iniciarSesion:', error);
    return res.status(500).json({
      autenticado: false,
      mensaje: 'Error interno del servidor durante la autenticación.'
    });
  }
};

module.exports = {
  registrarUsuario,
  iniciarSesion
};