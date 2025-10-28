const express = require('express');
const router = express.Router();
const bloqueoController = require('../controllers/bloqueoController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.get('/', bloqueoController.getAll);
router.get('/:id', bloqueoController.getById);
router.post('/', bloqueoController.create);
router.put('/:id', bloqueoController.update);
router.delete('/:id', bloqueoController.delete);

module.exports = router;
