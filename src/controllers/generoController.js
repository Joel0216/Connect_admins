const Genero = require('../models/Genero');
const createCrudController = require('./genericController');

const crud = createCrudController(Genero, 'Genre');

exports.create = async (req, res) => {
  const { nombre } = req.body;
  try {
    const genreId = await Genero.create({
      nombre, // Asumiendo que el modelo espera 'nombre'
    });
    res.status(201).json({ message: 'Genre created', id: genreId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { ...crud, create: exports.create };