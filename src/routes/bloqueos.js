const express = require('express');
const router = express.Router();
const bloqueoController = require('../controllers/bloqueoController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * components:
 *   schemas:
 *     Bloqueo:
 *       type: object
 *       properties:
 *         id_bloqueo:
 *           type: integer
 *           description: El ID autogenerado del bloqueo.
 *         id_bloqueador:
 *           type: integer
 *           description: ID del usuario que realiza el bloqueo.
 *         id_bloqueado:
 *           type: integer
 *           description: ID del usuario que es bloqueado.
 *         fecha_bloqueo:
 *           type: string
 *           format: date-time
 *           description: La fecha en que se realizó el bloqueo.
 *       example:
 *         id_bloqueo: 1
 *         id_bloqueador: 5
 *         id_bloqueado: 12
 *         fecha_bloqueo: "2023-11-01T12:00:00.000Z"
 */

/**
 * @swagger
 * tags:
 *   name: Bloqueos
 *   description: API para la gestión de bloqueos entre usuarios
 */

/**
 * @swagger
 * /api/bloqueos:
 *   get:
 *     summary: Retorna la lista de todos los bloqueos
 *     tags: [Bloqueos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La lista de bloqueos.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Bloqueo'
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/', bloqueoController.getAll);

/**
 * @swagger
 * /api/bloqueos/{id}:
 *   get:
 *     summary: Obtiene un bloqueo por su ID
 *     tags: [Bloqueos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del bloqueo"}]
 *     responses:
 *       200:
 *         description: Datos del bloqueo.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bloqueo'
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Bloqueo no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/:id', bloqueoController.getById);

/**
 * @swagger
 * /api/bloqueos:
 *   post:
 *     summary: Crea un nuevo bloqueo
 *     tags: [Bloqueos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_bloqueador:
 *                 type: integer
 *               id_bloqueado:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Bloqueo creado.
 *       400:
 *         description: Datos de entrada inválidos.
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.post('/', bloqueoController.create);

/**
 * @swagger
 * /api/bloqueos/{id}:
 *   put:
 *     summary: Actualiza un bloqueo (aunque no es una operación común)
 *     tags: [Bloqueos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del bloqueo"}]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_bloqueador:
 *                 type: integer
 *               id_bloqueado:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Bloqueo actualizado.
 *       400:
 *         description: Datos de entrada inválidos.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Bloqueo no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/:id', bloqueoController.update);

/**
 * @swagger
 * /api/bloqueos/{id}:
 *   delete:
 *     summary: Elimina un bloqueo por su ID
 *     tags: [Bloqueos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del bloqueo"}]
 *     responses:
 *       200:
 *         description: Bloqueo eliminado.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Bloqueo no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.delete('/:id', bloqueoController.delete);

module.exports = router;
