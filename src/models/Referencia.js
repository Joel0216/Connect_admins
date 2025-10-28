const db = require('../config/db');

const Referencia = {
  create: async (newReference) => {
    const [result] = await db.execute(
      'INSERT INTO Referencias (id_autor, id_referenciado, calificacion, comentario) VALUES (?, ?, ?, ?)',
      [newReference.authorId, newReference.referencedId, newReference.rating, newReference.comment]
    );
    return result.insertId;
  },
  findByReferencedId: async (referencedId) => {
    const [rows] = await db.execute('SELECT * FROM Referencias WHERE id_referenciado = ?', [referencedId]);
    return rows;
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Referencias');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Referencias WHERE id_referencia = ?', [id]);
    return rows[0];
  },
  update: async (id, referenceData) => {
    let query = 'UPDATE Referencias SET ';
    const params = [];
    const fields = [];

    if (referenceData.authorId) {
      fields.push('id_autor = ?');
      params.push(referenceData.authorId);
    }
    if (referenceData.referencedId) {
      fields.push('id_referenciado = ?');
      params.push(referenceData.referencedId);
    }
    if (referenceData.rating) {
      fields.push('calificacion = ?');
      params.push(referenceData.rating);
    }
    if (referenceData.comment) {
      fields.push('comentario = ?');
      params.push(referenceData.comment);
    }

    query += fields.join(', ') + ' WHERE id_referencia = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Referencias WHERE id_referencia = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Referencia;