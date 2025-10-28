const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventoController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.get('/', eventoController.getAll);
router.get('/:id', eventoController.getById);
router.post('/', eventoController.create);
router.put('/:id', eventoController.update);
router.delete('/:id', eventoController.delete);

module.exports = router;
