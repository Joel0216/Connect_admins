const Bloqueo = require('../models/Bloqueo');

exports.getAll = async (req, res) => {
  try {
    const blocks = await Bloqueo.findAll();
    res.json(blocks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const block = await Bloqueo.findById(req.params.id);
    if (!block) {
      return res.status(404).json({ message: 'Block not found' });
    }
    res.json(block);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { id_bloqueador, id_bloqueado } = req.body;
  try {
    const blockId = await Bloqueo.create({
      blockerId: id_bloqueador,
      blockedId: id_bloqueado,
    });
    res.status(201).json({ message: 'Block created', id: blockId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { id_bloqueador, id_bloqueado } = req.body;
  try {
    const affectedRows = await Bloqueo.update(id, {
      blockerId: id_bloqueador,
      blockedId: id_bloqueado,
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

exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await Bloqueo.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Block not found' });
    }
    res.json({ message: 'Block deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};