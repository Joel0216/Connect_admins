const express = require('express');
const router = express.Router();
const muestraController = require('../controllers/muestraController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Muestras
 *   description: Endpoints para gestionar muestras de audio
 */

/**
 * @swagger
 * /api/muestras:
 *   get:
 *     summary: Obtiene todas las muestras
 *     tags: [Muestras]
 *     responses:
 *       200:
 *         description: Lista de muestras
 */
router.get('/', muestraController.getAll);

/**
 * @swagger
 * /api/muestras/{id}:
 *   get:
 *     summary: Obtiene una muestra por ID
 *     tags: [Muestras]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la muestra
 *     responses:
 *       200:
 *         description: Detalles de la muestra
 *       404:
 *         description: Muestra no encontrada
 */
router.get('/:id', muestraController.getById);

/**
 * @swagger
 * /api/muestras:
 *   post:
 *     summary: Crea una nueva muestra
 *     tags: [Muestras]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               archivo_audio:
 *                 type: string
 *               id_usuario:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Muestra creada
 */
router.post('/', muestraController.create);

/**
 * @swagger
 * /api/muestras/{id}:
 *   put:
 *     summary: Actualiza una muestra
 *     tags: [Muestras]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la muestra
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               archivo_audio:
 *                 type: string
 *               id_usuario:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Muestra actualizada
 *       404:
 *         description: Muestra no encontrada
 */
router.put('/:id', muestraController.update);

/**
 * @swagger
 * /api/muestras/{id}:
 *   delete:
 *     summary: Elimina una muestra
 *     tags: [Muestras]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la muestra
 *     responses:
 *       200:
 *         description: Muestra eliminada
 *       404:
 *         description: Muestra no encontrada
 */
router.delete('/:id', muestraController.delete);

module.exports = router;
