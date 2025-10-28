const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.get('/', reporteController.getAll);
router.get('/:id', reporteController.getById);
router.post('/', reporteController.create);
router.put('/:id', reporteController.update);
router.delete('/:id', reporteController.delete);

module.exports = router;
