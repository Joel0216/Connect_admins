const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// Contraseñas fijas para administradores predeterminados (solo para desarrollo/ejemplo)
// En un entorno de producción, estas deberían cargarse de forma segura (ej. variables de entorno)
const ADMIN_USERS = [
  { email: 'yenglee2006@gmail.com', password: 'adminpass1' }, // Contraseña fija para yenglee2006@gmail.com
  { email: 'joelantoniopool@gmail.com', password: 'adminpass2' }, // Contraseña fija para joelantoniopool@gmail.com
  { email: 'juanduarte2317@gmail.com', password: 'adminpass3' }  // Contraseña fija para juanduarte2317@gmail.com
];

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Intentar autenticar como administrador predefinido
    const adminUser = ADMIN_USERS.find(admin => admin.email === email);
    if (adminUser && adminUser.password === password) {
      const token = jwt.sign({ id: email, isAdmin: true }, process.env.JWT_SECRET, {
        expiresIn: '1h'
      });
      return res.json({ token, message: 'Admin login successful' });
    }

    // Si no es un administrador predefinido, intentar autenticar contra la base de datos
    const user = await Usuario.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.contraseña);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const token = jwt.sign({ id: user.id_usuario, isAdmin: false }, process.env.JWT_SECRET, {
      expiresIn: '1h'
    });

    res.json({ token, message: 'User login successful' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};