const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const { protect } = require('../middlewares/auth');

// Todas las rutas de notas están protegidas
router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Notes
 *   description: Endpoints para gestionar notas
 */

/**
 * @swagger
 * /api/notes:
 *   get:
 *     summary: Obtiene todas las notas
 *     tags: [Notes]
 *     responses:
 *       200:
 *         description: Lista de notas
 */
router.get('/', noteController.getNotes);

/**
 * @swagger
 * /api/notes:
 *   post:
 *     summary: Crea una nueva nota
 *     tags: [Notes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Nota creada
 */
router.post('/', noteController.addNote);

module.exports = router;