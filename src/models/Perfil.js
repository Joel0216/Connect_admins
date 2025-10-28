const db = require('../config/db');

const Perfil = {
  create: async (newProfile) => {
    const [result] = await db.execute(
      'INSERT INTO Perfiles (id_usuario, descripcion_breve, experiencia, objetivos, visibilidad) VALUES (?, ?, ?, ?, ?)',
      [newProfile.userId, newProfile.description, newProfile.experience, newProfile.objectives, newProfile.visibility]
    );
    return result.insertId;
  },
  findByUserId: async (userId) => {
    const [rows] = await db.execute('SELECT * FROM Perfiles WHERE id_usuario = ?', [userId]);
    return rows[0];
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Perfiles');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Perfiles WHERE id_perfil = ?', [id]);
    return rows[0];
  },
  update: async (id, profileData) => {
    let query = 'UPDATE Perfiles SET ';
    const params = [];
    const fields = [];

    if (profileData.descripcion_breve) {
      fields.push('descripcion_breve = ?');
      params.push(profileData.descripcion_breve);
    }
    if (profileData.experiencia) {
      fields.push('experiencia = ?');
      params.push(profileData.experiencia);
    }
    if (profileData.objetivos) {
      fields.push('objetivos = ?');
      params.push(profileData.objetivos);
    }
    if (profileData.visibilidad) {
      fields.push('visibilidad = ?');
      params.push(profileData.visibilidad);
    }

    query += fields.join(', ') + ' WHERE id_perfil = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Perfiles WHERE id_perfil = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Perfil;