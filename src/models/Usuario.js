const db = require('../config/db');

const Usuario = {
  create: async (newUser) => {
    const [result] = await db.execute(
      'INSERT INTO Usuarios (correo_electronico, contraseña, nombre_completo) VALUES (?, ?, ?)',
      [newUser.email, newUser.password, newUser.name]
    );
    return result.insertId;
  },
  findByEmail: async (email) => {
    const [rows] = await db.execute('SELECT * FROM Usuarios WHERE correo_electronico = ?', [email]);
    return rows[0];
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Usuarios WHERE id_usuario = ?', [id]);
    return rows[0];
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Usuarios');
    return rows;
  },
  update: async (id, userData) => {
    let query = 'UPDATE Usuarios SET ';
    const params = [];
    const fields = [];

    if (userData.email) {
      fields.push('correo_electronico = ?');
      params.push(userData.email);
    }
    if (userData.password) {
      fields.push('contraseña = ?');
      params.push(userData.password);
    }
    if (userData.name) {
      fields.push('nombre_completo = ?');
      params.push(userData.name);
    }
    if (userData.estado_cuenta) {
      fields.push('estado_cuenta = ?');
      params.push(userData.estado_cuenta);
    }

    query += fields.join(', ') + ' WHERE id_usuario = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Usuarios WHERE id_usuario = ?', [id]);
    return result.affectedRows;
  },
  updateLastAccess: async (id) => {
    const [result] = await db.execute(
      'UPDATE Usuarios SET fecha_ultimo_acceso = NOW() WHERE id_usuario = ?',
      [id]
    );
    return result.affectedRows;
  },
  checkEmailExists: async (email) => {
    const [rows] = await db.execute(
      'SELECT COUNT(*) as count FROM Usuarios WHERE correo_electronico = ?',
      [email.toLowerCase()]
    );
    return rows[0].count > 0;
  }
};

module.exports = Usuario;