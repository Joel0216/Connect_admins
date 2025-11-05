const Bloqueo = require('../models/Bloqueo');
const createCrudController = require('./genericController');

const crud = createCrudController(Bloqueo, 'Block');

exports.create = async (req, res) => {
  const { id_bloqueador, id_bloqueado } = req.body;
  try {
    const blockId = await Bloqueo.create({
      id_bloqueador,
      id_bloqueado,
    });
    res.status(201).json({ message: 'Block created', id: blockId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id_bloqueador, id_bloqueado } = req.body;
  try {
    // La función genérica 'update' ya usa req.params.id y req.body
    const affectedRows = await Bloqueo.update(req.params.id, {
      id_bloqueador,
      id_bloqueado,
    });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Block not found' });
    }
    res.json({ message: 'Block updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { ...crud, create: exports.create, update: exports.update };