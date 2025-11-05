const express = require('express');
const router = express.Router();
const perfilController = require('../controllers/perfilController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * components:
 *   schemas:
 *     Perfil:
 *       type: object
 *       properties:
 *         id_perfil:
 *           type: integer
 *           description: El ID autogenerado del perfil.
 *         id_usuario:
 *           type: integer
 *           description: ID del usuario al que pertenece el perfil.
 *         nombre_usuario:
 *           type: string
 *           description: Nombre de usuario público.
 *         biografia:
 *           type: string
 *           description: Biografía del usuario.
 *         ubicacion:
 *           type: string
 *           description: Ubicación del usuario.
 *       example:
 *         id_perfil: 1
 *         id_usuario: 5
 *         nombre_usuario: "rockstar88"
 *         biografia: "Guitarrista apasionado en busca de una banda."
 *         ubicacion: "Madrid, España"
 */

/**
 * @swagger
 * tags:
 *   name: Perfiles
 *   description: API para la gestión de perfiles de usuario
 */

/**
 * @swagger
 * /api/perfiles:
 *   get:
 *     summary: Retorna la lista de todos los perfiles
 *     tags: [Perfiles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La lista de perfiles.
 *         content:
 *           application/json:
 *             schema:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/Perfil'
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/', perfilController.getAll);

/**
 * @swagger
 * /api/perfiles/{id}:
 *   get:
 *     summary: Obtiene un perfil por su ID
 *     tags: [Perfiles]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del perfil"}]
 *     responses:
 *       200:
 *         description: Datos del perfil.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Perfil'
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Perfil no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/:id', perfilController.getById);

/**
 * @swagger
 * /api/perfiles:
 *   post:
 *     summary: Crea un nuevo perfil
 *     tags: [Perfiles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Perfil'
 *     responses:
 *       201:
 *         description: Perfil creado.
 *       400:
 *         description: Datos de entrada inválidos.
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.post('/', perfilController.create);

/**
 * @swagger
 * /api/perfiles/{id}:
 *   put:
 *     summary: Actualiza un perfil por su ID
 *     tags: [Perfiles]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del perfil"}]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Perfil'
 *     responses:
 *       200:
 *         description: Perfil actualizado.
 *       400:
 *         description: Datos de entrada inválidos.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Perfil no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/:id', perfilController.update);

/**
 * @swagger
 * /api/perfiles/{id}:
 *   delete:
 *     summary: Elimina un perfil por su ID
 *     tags: [Perfiles]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del perfil"}]
 *     responses:
 *       200:
 *         description: Perfil eliminado.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Perfil no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.delete('/:id', perfilController.delete);

module.exports = router;
