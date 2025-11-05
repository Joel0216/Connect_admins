const express = require('express');
const router = express.Router();
const generoController = require('../controllers/generoController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * components:
 *   schemas:
 *     Genero:
 *       type: object
 *       required:
 *         - nombre
 *       properties:
 *         id_genero:
 *           type: integer
 *           description: El ID autogenerado del género.
 *         nombre:
 *           type: string
 *           description: El nombre del género musical.
 *       example:
 *         id_genero: 1
 *         nombre: "Rock"
 */

/**
 * @swagger
 * tags:
 *   name: Generos
 *   description: API para la gestión de géneros musicales
 */

/**
 * @swagger
 * /api/generos:
 *   get:
 *     summary: Retorna la lista de todos los géneros
 *     tags: [Generos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La lista de géneros.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Genero'
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/', generoController.getAll);

/**
 * @swagger
 * /api/generos/{id}:
 *   get:
 *     summary: Obtiene un género por su ID
 *     tags: [Generos]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del género
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Datos del género.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Genero'
 *       404:
 *         description: Género no encontrado.
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/:id', generoController.getById);

/**
 * @swagger
 * /api/generos:
 *   post:
 *     summary: Crea un nuevo género
 *     tags: [Generos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Genero'
 *     responses:
 *       201:
 *         description: Género creado.
 *       400:
 *         description: Datos de entrada inválidos.
 *       401:
 *         description: No autorizado.
 *       500:
 *         description: Error interno del servidor.
 */
router.post('/', generoController.create);

/**
 * @swagger
 * /api/generos/{id}:
 *   put:
 *     summary: Actualiza un género por su ID
 *     tags: [Generos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del género"}]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Genero'
 *     responses:
 *       200:
 *         description: Género actualizado.
 *       400:
 *         description: Datos de entrada inválidos.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Género no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/:id', generoController.update);

/**
 * @swagger
 * /api/generos/{id}:
 *   delete:
 *     summary: Elimina un género por su ID
 *     tags: [Generos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del género"}]
 *     responses:
 *       200:
 *         description: Género eliminado.
 *       401:
 *         description: No autorizado.
 *       404:
 *         description: Género no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.delete('/:id', generoController.delete);

module.exports = router;
