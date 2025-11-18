const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

/**
 * Registra un nuevo administrador
 * @route POST /api/auth/register
 */
exports.register = async (req, res) => {
  try {
    const { email, password, fullName } = req.body;

    // Verificar si el email ya existe
    const existingUser = await Usuario.findByEmail(email.toLowerCase());
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'El correo electrónico ya está registrado'
      });
    }

    // Hash de la contraseña con bcrypt
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Crear usuario en la base de datos
    const userId = await Usuario.create({
      email: email.toLowerCase(),
      password: hashedPassword,
      name: fullName.trim()
    });

    // Generar token JWT
    const token = jwt.sign(
      { id: userId, isAdmin: true },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Log de registro exitoso (sin información sensible)
    console.log(`[${new Date().toISOString()}] Nuevo administrador registrado: ${email.toLowerCase()}`);

    // Respuesta exitosa
    res.status(201).json({
      success: true,
      message: 'Cuenta creada exitosamente',
      token,
      user: {
        id: userId,
        email: email.toLowerCase(),
        name: fullName.trim(),
        isAdmin: true
      }
    });

  } catch (error) {
    // Log de error (sin exponer detalles al cliente)
    console.error(`[${new Date().toISOString()}] Error en registro:`, {
      message: error.message,
      code: error.code
    });

    // Manejo de errores específicos de base de datos
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'El correo electrónico ya está registrado'
      });
    }

    // Error genérico
    res.status(500).json({
      success: false,
      message: 'Error del servidor al crear la cuenta'
    });
  }
};

/**
 * Inicia sesión de un administrador
 * @route POST /api/auth/login
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario por email (normalizado a minúsculas)
    const user = await Usuario.findByEmail(email.toLowerCase());
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    // Verificar contraseña con bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.contraseña);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    // Actualizar fecha de último acceso
    await Usuario.updateLastAccess(user.id_usuario);

    // Generar token JWT
    const token = jwt.sign(
      { id: user.id_usuario, isAdmin: true },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Log de login exitoso (sin información sensible)
    console.log(`[${new Date().toISOString()}] Login exitoso: ${email.toLowerCase()}`);

    // Respuesta exitosa
    res.json({
      success: true,
      message: 'Login exitoso',
      token,
      user: {
        id: user.id_usuario,
        email: user.correo_electronico,
        name: user.nombre_completo,
        isAdmin: true // Por ahora todos son admins, después se puede agregar un campo en la BD
      }
    });

  } catch (error) {
    // Log de error (sin exponer detalles al cliente)
    console.error(`[${new Date().toISOString()}] Error en login:`, {
      message: error.message,
      code: error.code
    });

    // Error genérico
    res.status(500).json({
      success: false,
      message: 'Error del servidor al iniciar sesión'
    });
  }
};