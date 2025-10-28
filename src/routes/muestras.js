const express = require('express');
const router = express.Router();
const muestraController = require('../controllers/muestraController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.get('/', muestraController.getAll);
router.get('/:id', muestraController.getById);
router.post('/', muestraController.create);
router.put('/:id', muestraController.update);
router.delete('/:id', muestraController.delete);

module.exports = router;
