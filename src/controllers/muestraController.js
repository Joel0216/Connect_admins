const Muestra = require('../models/Muestra');

exports.getAll = async (req, res) => {
  try {
    const samples = await Muestra.findAll();
    res.json(samples);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const sample = await Muestra.findById(req.params.id);
    if (!sample) {
      return res.status(404).json({ message: 'Sample not found' });
    }
    res.json(sample);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { id_perfil, tipo, ruta_archivo, descripcion } = req.body;
  try {
    const sampleId = await Muestra.create({
      profileId: id_perfil,
      type: tipo,
      filePath: ruta_archivo,
      description: descripcion,
    });
    res.status(201).json({ message: 'Sample created', id: sampleId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { id_perfil, tipo, ruta_archivo, descripcion } = req.body;
  try {
    const affectedRows = await Muestra.update(id, {
      profileId: id_perfil,
      type: tipo,
      filePath: ruta_archivo,
      description: descripcion,
    });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Sample not found' });
    }
    res.json({ message: 'Sample updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await Muestra.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Sample not found' });
    }
    res.json({ message: 'Sample deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};