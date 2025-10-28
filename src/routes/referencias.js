const express = require('express');
const router = express.Router();
const referenciaController = require('../controllers/referenciaController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.get('/', referenciaController.getAll);
router.get('/:id', referenciaController.getById);
router.post('/', referenciaController.create);
router.put('/:id', referenciaController.update);
router.delete('/:id', referenciaController.delete);

module.exports = router;
