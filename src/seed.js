const bcrypt = require('bcrypt');
const db = require('./config/db');

const admins = [
  {
    email: 'yenglee2006@gmail.com',
    name: 'Yeng Lee'
  },
  {
    email: 'joelantoniopool@gmail.com',
    name: 'Joel Antonio Pool'
  },
  {
    email: 'juanduarte2317@gmail.com',
    name: 'Juan Duarte'
  }
];

const generateRandomPassword = () => {
  return Math.random().toString(36).slice(-8);
};

const seedAdmins = async () => {
  try {
    for (const admin of admins) {
      const password = generateRandomPassword();
      const hashedPassword = await bcrypt.hash(password, 10);
      await db.execute(
        'INSERT INTO Usuarios (correo_electronico, contraseña, nombre_completo) VALUES (?, ?, ?)',
        [admin.email, hashedPassword, admin.name]
      );
      console.log(`Admin user ${admin.email} created with password: ${password}`);
    }
    console.log('Admin users seeded successfully.');
  } catch (error) {
    console.error('Error seeding admin users:', error);
  }
  process.exit();
};

seedAdmins();
