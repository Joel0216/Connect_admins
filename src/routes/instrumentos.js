const express = require('express');
const router = express.Router();
const instrumentoController = require('../controllers/instrumentoController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * components:
 *   schemas:
 *     Instrumento:
 *       type: object
 *       required:
 *         - nombre
 *       properties:
 *         id_instrumento:
 *           type: integer
 *           description: El ID autogenerado del instrumento.
 *         nombre:
 *           type: string
 *           description: El nombre del instrumento musical.
 *       example:
 *         id_instrumento: 1
 *         nombre: "Guitarra Eléctrica"
 */

/**
 * @swagger
 * tags:
 *   name: Instrumentos
 *   description: API para la gestión de instrumentos musicales
 */

/**
 * @swagger
 * /api/instrumentos:
 *   get:
 *     summary: Retorna la lista de todos los instrumentos
 *     tags: [Instrumentos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La lista de instrumentos.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Instrumento'
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/', instrumentoController.getAll);

/**
 * @swagger
 * /api/instrumentos/{id}:
 *   get:
 *     summary: Obtiene un instrumento por su ID
 *     tags: [Instrumentos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del instrumento"}]
 *     responses:
 *       200:
 *         description: Datos del instrumento.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Instrumento'
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Instrumento no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/:id', instrumentoController.getById);

/**
 * @swagger
 * /api/instrumentos:
 *   post:
 *     summary: Crea un nuevo instrumento
 *     tags: [Instrumentos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Instrumento'
 *     responses:
 *       201:
 *         description: Instrumento creado.
 *       400:
 *         description: Datos de entrada inválidos.
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.post('/', instrumentoController.create);

/**
 * @swagger
 * /api/instrumentos/{id}:
 *   put:
 *     summary: Actualiza un instrumento por su ID
 *     tags: [Instrumentos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del instrumento"}]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Instrumento'
 *     responses:
 *       200:
 *         description: Instrumento actualizado.
 *       400:
 *         description: Datos de entrada inválidos.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Instrumento no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/:id', instrumentoController.update);

/**
 * @swagger
 * /api/instrumentos/{id}:
 *   delete:
 *     summary: Elimina un instrumento por su ID
 *     tags: [Instrumentos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del instrumento"}]
 *     responses:
 *       200:
 *         description: Instrumento eliminado.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Instrumento no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.delete('/:id', instrumentoController.delete);

module.exports = router;
