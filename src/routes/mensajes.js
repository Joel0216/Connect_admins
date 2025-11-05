const express = require('express');
const router = express.Router();
const mensajeController = require('../controllers/mensajeController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Mensajes
 *   description: Endpoints para gestionar mensajes
 */

/**
 * @swagger
 * /api/mensajes:
 *   get:
 *     summary: Obtiene todos los mensajes
 *     tags: [Mensajes]
 *     responses:
 *       200:
 *         description: Lista de mensajes
 */
router.get('/', mensajeController.getAll);

/**
 * @swagger
 * /api/mensajes/{id}:
 *   get:
 *     summary: Obtiene un mensaje por ID
 *     tags: [Mensajes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del mensaje
 *     responses:
 *       200:
 *         description: Detalles del mensaje
 *       404:
 *         description: Mensaje no encontrado
 */
router.get('/:id', mensajeController.getById);

/**
 * @swagger
 * /api/mensajes:
 *   post:
 *     summary: Crea un nuevo mensaje
 *     tags: [Mensajes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               contenido:
 *                 type: string
 *               emisor_id:
 *                 type: integer
 *               receptor_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Mensaje creado
 */
router.post('/', mensajeController.create);

/**
 * @swagger
 * /api/mensajes/{id}:
 *   put:
 *     summary: Actualiza un mensaje
 *     tags: [Mensajes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del mensaje
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               contenido:
 *                 type: string
 *               emisor_id:
 *                 type: integer
 *               receptor_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Mensaje actualizado
 *       404:
 *         description: Mensaje no encontrado
 */
router.put('/:id', mensajeController.update);

/**
 * @swagger
 * /api/mensajes/{id}:
 *   delete:
 *     summary: Elimina un mensaje
 *     tags: [Mensajes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del mensaje
 *     responses:
 *       200:
 *         description: Mensaje eliminado
 *       404:
 *         description: Mensaje no encontrado
 */
router.delete('/:id', mensajeController.delete);

module.exports = router;
