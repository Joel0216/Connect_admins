const bcrypt = require('bcrypt');
const Usuario = require('../models/Usuario');

exports.getAll = async (req, res) => {
  try {
    const users = await Usuario.findAll();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const user = await Usuario.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { correo_electronico, contraseña, nombre_completo } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(contraseña, 10);
    const userId = await Usuario.create({
      email: correo_electronico,
      password: hashedPassword,
      name: nombre_completo,
    });
    res.status(201).json({ message: 'User created', id: userId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { correo_electronico, contraseña, nombre_completo, estado_cuenta } = req.body;
  try {
    let hashedPassword;
    if (contraseña) {
      hashedPassword = await bcrypt.hash(contraseña, 10);
    }
    const affectedRows = await Usuario.update(id, {
      email: correo_electronico,
      password: hashedPassword,
      name: nombre_completo,
      estado_cuenta: estado_cuenta
    });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await Usuario.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};