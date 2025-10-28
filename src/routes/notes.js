const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const { protect } = require('../middlewares/auth');

// Todas las rutas de notas están protegidas
router.use(protect);

router.get('/', noteController.getNotes);
router.post('/', noteController.addNote);

module.exports = router;