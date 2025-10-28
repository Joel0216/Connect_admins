const db = require('../config/db');

const Muestra = {
  create: async (newSample) => {
    const [result] = await db.execute(
      'INSERT INTO Muestras_Multimedia (id_perfil, tipo, ruta_archivo, descripcion) VALUES (?, ?, ?, ?)',
      [newSample.profileId, newSample.type, newSample.filePath, newSample.description]
    );
    return result.insertId;
  },
  findByProfileId: async (profileId) => {
    const [rows] = await db.execute('SELECT * FROM Muestras_Multimedia WHERE id_perfil = ?', [profileId]);
    return rows;
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Muestras_Multimedia');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Muestras_Multimedia WHERE id_muestra = ?', [id]);
    return rows[0];
  },
  update: async (id, sampleData) => {
    let query = 'UPDATE Muestras_Multimedia SET ';
    const params = [];
    const fields = [];

    if (sampleData.profileId) {
      fields.push('id_perfil = ?');
      params.push(sampleData.profileId);
    }
    if (sampleData.type) {
      fields.push('tipo = ?');
      params.push(sampleData.type);
    }
    if (sampleData.filePath) {
      fields.push('ruta_archivo = ?');
      params.push(sampleData.filePath);
    }
    if (sampleData.description) {
      fields.push('descripcion = ?');
      params.push(sampleData.description);
    }

    query += fields.join(', ') + ' WHERE id_muestra = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Muestras_Multimedia WHERE id_muestra = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Muestra;