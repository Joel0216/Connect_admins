const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Reportes
 *   description: Endpoints para gestionar reportes
 */

/**
 * @swagger
 * /api/reportes:
 *   get:
 *     summary: Obtiene todos los reportes
 *     tags: [Reportes]
 *     responses:
 *       200:
 *         description: Lista de reportes
 */
router.get('/', reporteController.getAll);

/**
 * @swagger
 * /api/reportes/{id}:
 *   get:
 *     summary: Obtiene un reporte por ID
 *     tags: [Reportes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del reporte
 *     responses:
 *       200:
 *         description: Detalles del reporte
 *       404:
 *         description: Reporte no encontrado
 */
router.get('/:id', reporteController.getById);

/**
 * @swagger
 * /api/reportes:
 *   post:
 *     summary: Crea un nuevo reporte
 *     tags: [Reportes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_reportado:
 *                 type: integer
 *               id_reportador:
 *                 type: integer
 *               motivo:
 *                 type: string
 *               estado:
 *                 type: string
 *     responses:
 *       201:
 *         description: Reporte creado
 */
router.post('/', reporteController.create);

/**
 * @swagger
 * /api/reportes/{id}:
 *   put:
 *     summary: Actualiza un reporte
 *     tags: [Reportes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del reporte
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_reportado:
 *                 type: integer
 *               id_reportador:
 *                 type: integer
 *               motivo:
 *                 type: string
 *               estado:
 *                 type: string
 *     responses:
 *       200:
 *         description: Reporte actualizado
 *       404:
 *         description: Reporte no encontrado
 */
router.put('/:id', reporteController.update);

/**
 * @swagger
 * /api/reportes/{id}:
 *   delete:
 *     summary: Elimina un reporte
 *     tags: [Reportes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del reporte
 *     responses:
 *       200:
 *         description: Reporte eliminado
 *       404:
 *         description: Reporte no encontrado
 */
router.delete('/:id', reporteController.delete);

module.exports = router;
