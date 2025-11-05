const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventoController');
const { protect } = require('../middlewares/auth');

router.use(protect);

/**
 * @swagger
 * components:
 *   schemas:
 *     Evento:
 *       type: object
 *       properties:
 *         id_evento:
 *           type: integer
 *           description: El ID autogenerado del evento.
 *         titulo:
 *           type: string
 *           description: Título del evento.
 *         descripcion:
 *           type: string
 *           description: Descripción del evento.
 *         fecha:
 *           type: string
 *           format: date-time
 *           description: Fecha y hora del evento.
 *         ubicacion:
 *           type: string
 *           description: Ubicación del evento.
 *         id_organizador:
 *           type: integer
 *           description: ID del usuario que organiza el evento.
 *       example:
 *         id_evento: 1
 *         titulo: "Concierto de Rock"
 *         descripcion: "Gran concierto de bandas locales."
 *         fecha_evento: "2024-12-25T20:00:00.000Z"
 *         ubicacion: "Estadio Nacional"
 *         id_organizador: 5
 */

/**
 * @swagger
 * tags:
 *   name: Eventos
 *   description: API para la gestión de eventos
 */

/**
 * @swagger
 * /api/eventos:
 *   get:
 *     summary: Retorna la lista de todos los eventos
 *     tags: [Eventos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La lista de eventos.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Evento'
 *       401: {description: "No autorizado."}
 *       500: {description: "Error interno del servidor."}
 */
router.get('/', eventoController.getAll);

/**
 * @swagger
 * /api/eventos/{id}:
 *   get:
 *     summary: Obtiene un evento por su ID
 *     tags: [Eventos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del evento"}]
 *     responses:
 *       200:
 *         description: Datos del evento.
 *         content:
 *           application/json:
 *             schema: {$ref: '#/components/schemas/Evento'}
 *       401: {description: "No autorizado."}
 *       404: {description: "Evento no encontrado."}
 *       500: {description: "Error interno del servidor."}
 */
router.get('/:id', eventoController.getById);

/**
 * @swagger
 * /api/eventos:
 *   post:
 *     summary: Crea un nuevo evento
 *     tags: [Eventos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: {$ref: '#/components/schemas/Evento'}
 *     responses:
 *       201: {description: "Evento creado."}
 *       400: {description: "Datos de entrada inválidos."}
 *       401: {description: "No autorizado."}
 *       500: {description: "Error interno del servidor."}
 */
router.post('/', eventoController.create);

/**
 * @swagger
 * /api/eventos/{id}:
 *   put:
 *     summary: Actualiza un evento por su ID
 *     tags: [Eventos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del evento"}]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: {$ref: '#/components/schemas/Evento'}
 *     responses:
 *       200: {description: "Evento actualizado."}
 *       400: {description: "Datos de entrada inválidos."}
 *       401: {description: "No autorizado."}
 *       404: {description: "Evento no encontrado."}
 *       500: {description: "Error interno del servidor."}
 */
router.put('/:id', eventoController.update);

/**
 * @swagger
 * /api/eventos/{id}:
 *   delete:
 *     summary: Elimina un evento por su ID
 *     tags: [Eventos]
 *     security:
 *       - bearerAuth: []
 *     parameters: [{in: path, name: id, schema: {type: integer}, required: true, description: "El ID del evento"}]
 *     responses:
 *       200: {description: "Evento eliminado."}
 *       401: {description: "No autorizado."}
 *       404: {description: "Evento no encontrado."}
 *       500: {description: "Error interno del servidor."}
 */
router.delete('/:id', eventoController.delete);

module.exports = router;
