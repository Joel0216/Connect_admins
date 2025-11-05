const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       properties:
 *         id_usuario:
 *           type: integer
 *           description: El ID autogenerado del usuario.
 *         correo_electronico:
 *           type: string
 *           format: email
 *           description: El correo electrónico del usuario.
 *         nombre_completo:
 *           type: string
 *           description: El nombre completo del usuario.
 *         fecha_registro:
 *           type: string
 *           format: date-time
 *           description: La fecha en que el usuario se registró.
 *         estado_cuenta:
 *           type: string
 *           description: El estado actual de la cuenta del usuario.
 *           enum: [activo, inactivo, suspendido]
 *       example:
 *         id_usuario: 1
 *         correo_electronico: "test@example.com"
 *         nombre_completo: "Juan Perez"
 *         fecha_registro: "2023-10-27T10:00:00.000Z"
 *         estado_cuenta: "activo"
 */

/**
 * @swagger
 * tags:
 *   name: Usuarios
 *   description: API para la gestión de usuarios
 */

/**
 * @swagger
 * /api/usuarios:
 *   get:
 *     summary: Retorna la lista de todos los usuarios
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La lista de usuarios.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Usuario'
 *       401:
 *         description: No autorizado (token no válido o no proporcionado).
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/', usuarioController.getAll);

/**
 * @swagger
 * /api/usuarios/{id}:
 *   get:
 *     summary: Obtiene un usuario por su ID
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del usuario
 *     responses:
 *       200:
 *         description: La descripción del usuario por ID.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Usuario' }
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: El usuario no fue encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/:id', usuarioController.getById);

/**
 * @swagger
 * /api/usuarios:
 *   post:
 *     summary: Crea un nuevo usuario
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [correo_electronico, contraseña, nombre_completo]
 *             properties:
 *               correo_electronico:
 *                 type: string
 *                 format: email
 *               contraseña:
 *                 type: string
 *                 format: password
 *               nombre_completo:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente.
 *       400:
 *         description: Datos de entrada inválidos (ej. correo ya existe, contraseña débil).
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.post('/', usuarioController.create);

/**
 * @swagger
 * /api/usuarios/{id}:
 *   put:
 *     summary: Actualiza un usuario por su ID
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del usuario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               correo_electronico:
 *                 type: string
 *                 format: email
 *               contraseña:
 *                 type: string
 *                 format: password
 *                 description: "Dejar en blanco para no cambiar la contraseña."
 *               nombre_completo:
 *                 type: string
 *               estado_cuenta:
 *                 type: string
 *                 enum: [activo, inactivo, suspendido]
 *     responses:
 *       200:
 *         description: Usuario actualizado.
 *       400:
 *         description: Datos de entrada inválidos.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Usuario no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/:id', usuarioController.update);

/**
 * @swagger
 * /api/usuarios/{id}:
 *   delete:
 *     summary: Elimina un usuario por su ID
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del usuario
 *     responses:
 *       200:
 *         description: Usuario eliminado.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Usuario no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.delete('/:id', usuarioController.delete);

module.exports = router;
