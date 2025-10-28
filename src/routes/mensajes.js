const express = require('express');
const router = express.Router();
const mensajeController = require('../controllers/mensajeController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.get('/', mensajeController.getAll);
router.get('/:id', mensajeController.getById);
router.post('/', mensajeController.create);
router.put('/:id', mensajeController.update);
router.delete('/:id', mensajeController.delete);

module.exports = router;
