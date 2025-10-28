const Instrumento = require('../models/Instrumento');

exports.getAll = async (req, res) => {
  try {
    const instruments = await Instrumento.findAll();
    res.json(instruments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const instrument = await Instrumento.findById(req.params.id);
    if (!instrument) {
      return res.status(404).json({ message: 'Instrument not found' });
    }
    res.json(instrument);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { nombre, categoria } = req.body;
  try {
    const instrumentId = await Instrumento.create({
      name: nombre,
      category: categoria,
    });
    res.status(201).json({ message: 'Instrument created', id: instrumentId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { nombre, categoria } = req.body;
  try {
    const affectedRows = await Instrumento.update(id, {
      name: nombre,
      category: categoria,
    });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Instrument not found' });
    }
    res.json({ message: 'Instrument updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await Instrumento.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Instrument not found' });
    }
    res.json({ message: 'Instrument deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};