const express = require('express');
const router = express.Router();
const perfilController = require('../controllers/perfilController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.get('/', perfilController.getAll);
router.get('/:id', perfilController.getById);
router.post('/', perfilController.create);
router.put('/:id', perfilController.update);
router.delete('/:id', perfilController.delete);

module.exports = router;
