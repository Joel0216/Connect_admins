const Perfil = require('../models/Perfil');

exports.getAll = async (req, res) => {
  try {
    const profiles = await Perfil.findAll();
    res.json(profiles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const profile = await Perfil.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { id_usuario, descripcion_breve, experiencia, objetivos, visibilidad } = req.body;
  try {
    const profileId = await Perfil.create({
      userId: id_usuario,
      description: descripcion_breve,
      experience: experiencia,
      objectives: objetivos,
      visibility: visibilidad,
    });
    res.status(201).json({ message: 'Profile created', id: profileId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { descripcion_breve, experiencia, objetivos, visibilidad } = req.body;
  try {
    const affectedRows = await Perfil.update(id, {
      descripcion_breve,
      experiencia,
      objetivos,
      visibilidad,
    });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json({ message: 'Profile updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await Perfil.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json({ message: 'Profile deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};