const express = require('express');
const router = express.Router();
const referenciaController = require('../controllers/referenciaController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Referencias
 *   description: Endpoints para gestionar referencias musicales
 */

/**
 * @swagger
 * /api/referencias:
 *   get:
 *     summary: Obtiene todas las referencias
 *     tags: [Referencias]
 *     responses:
 *       200:
 *         description: Lista de referencias
 */
router.get('/', referenciaController.getAll);

/**
 * @swagger
 * /api/referencias/{id}:
 *   get:
 *     summary: Obtiene una referencia por ID
 *     tags: [Referencias]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la referencia
 *     responses:
 *       200:
 *         description: Detalles de la referencia
 *       404:
 *         description: Referencia no encontrada
 */
router.get('/:id', referenciaController.getById);

/**
 * @swagger
 * /api/referencias:
 *   post:
 *     summary: Crea una nueva referencia
 *     tags: [Referencias]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_usuario:
 *                 type: integer
 *               nombre_artista:
 *                 type: string
 *               enlace_plataforma:
 *                 type: string
 *     responses:
 *       201:
 *         description: Referencia creada
 */
router.post('/', referenciaController.create);

/**
 * @swagger
 * /api/referencias/{id}:
 *   put:
 *     summary: Actualiza una referencia
 *     tags: [Referencias]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la referencia
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_usuario:
 *                 type: integer
 *               nombre_artista:
 *                 type: string
 *               enlace_plataforma:
 *                 type: string
 *     responses:
 *       200:
 *         description: Referencia actualizada
 *       404:
 *         description: Referencia no encontrada
 */
router.put('/:id', referenciaController.update);

/**
 * @swagger
 * /api/referencias/{id}:
 *   delete:
 *     summary: Elimina una referencia
 *     tags: [Referencias]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la referencia
 *     responses:
 *       200:
 *         description: Referencia eliminada
 *       404:
 *         description: Referencia no encontrada
 */
router.delete('/:id', referenciaController.delete);

module.exports = router;
