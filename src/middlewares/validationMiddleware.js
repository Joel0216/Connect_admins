/**
 * Middleware de Validación Backend
 * Valida datos de entrada usando express-validator
 * 
 * Las validaciones reflejan las restricciones de la base de datos MySQL
 * y las reglas de negocio de la aplicación.
 */

const { body, validationResult } = require('express-validator');

/**
 * Validaciones para el registro de administradores
 * 
 * Campos validados:
 * - email: VARCHAR(255) UNIQUE NOT NULL
 * - password: VARCHAR(255) NOT NULL (almacenado como hash bcrypt)
 * - fullName: VARCHAR(255) NOT NULL
 */
const registerValidation = [
  // Email
  body('email')
    .trim()
    .toLowerCase()
    .notEmpty().withMessage('El correo electrónico es obligatorio')
    .isEmail().withMessage('Formato de correo inválido')
    .isLength({ max: 255 }).withMessage('El correo no puede exceder 255 caracteres')
    .normalizeEmail(),

  // Password
  body('password')
    .notEmpty().withMessage('La contraseña es obligatoria')
    .isLength({ min: 8, max: 255 }).withMessage('La contraseña debe tener entre 8 y 255 caracteres')
    .matches(/[A-Z]/).withMessage('La contraseña debe contener al menos una letra mayúscula')
    .matches(/[a-z]/).withMessage('La contraseña debe contener al menos una letra minúscula')
    .matches(/[0-9]/).withMessage('La contraseña debe contener al menos un número')
    .matches(/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/).withMessage('La contraseña debe contener al menos un carácter especial'),

  // Full Name
  body('fullName')
    .trim()
    .notEmpty().withMessage('El nombre completo es obligatorio')
    .isLength({ min: 3, max: 255 }).withMessage('El nombre debe tener entre 3 y 255 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s']+$/).withMessage('El nombre solo puede contener letras, espacios, acentos y apóstrofes')
    .custom((value) => {
      // Verificar que no tenga espacios múltiples
      if (/\s{2,}/.test(value)) {
        throw new Error('El nombre no puede contener espacios múltiples consecutivos');
      }
      return true;
    }),

  // Middleware para procesar errores de validación
  (req, res, next) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(err => ({
          field: err.path || err.param,
          message: err.msg
        }))
      });
    }
    
    next();
  }
];

/**
 * Validaciones para el login de administradores
 * 
 * Validación básica de formato, la verificación de credenciales
 * se realiza en el controlador.
 */
const loginValidation = [
  // Email
  body('email')
    .trim()
    .toLowerCase()
    .notEmpty().withMessage('El correo electrónico es obligatorio')
    .isEmail().withMessage('Formato de correo inválido')
    .normalizeEmail(),

  // Password
  body('password')
    .notEmpty().withMessage('La contraseña es obligatoria'),

  // Middleware para procesar errores de validación
  (req, res, next) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(err => ({
          field: err.path || err.param,
          message: err.msg
        }))
      });
    }
    
    next();
  }
];

module.exports = {
  registerValidation,
  loginValidation
};
