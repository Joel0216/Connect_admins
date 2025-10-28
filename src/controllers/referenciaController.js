const Referencia = require('../models/Referencia');

exports.getAll = async (req, res) => {
  try {
    const references = await Referencia.findAll();
    res.json(references);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const reference = await Referencia.findById(req.params.id);
    if (!reference) {
      return res.status(404).json({ message: 'Reference not found' });
    }
    res.json(reference);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { id_autor, id_referenciado, calificacion, comentario } = req.body;
  try {
    const referenceId = await Referencia.create({
      authorId: id_autor,
      referencedId: id_referenciado,
      rating: calificacion,
      comment: comentario,
    });
    res.status(201).json({ message: 'Reference created', id: referenceId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { id_autor, id_referenciado, calificacion, comentario } = req.body;
  try {
    const affectedRows = await Referencia.update(id, {
      authorId: id_autor,
      referencedId: id_referenciado,
      rating: calificacion,
      comment: comentario,
    });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Reference not found' });
    }
    res.json({ message: 'Reference updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await Referencia.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Reference not found' });
    }
    res.json({ message: 'Reference deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};