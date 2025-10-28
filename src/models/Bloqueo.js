const db = require('../config/db');

const Bloqueo = {
  create: async (newBlock) => {
    const [result] = await db.execute(
      'INSERT INTO Bloqueos (id_bloqueador, id_bloqueado) VALUES (?, ?)',
      [newBlock.blockerId, newBlock.blockedId]
    );
    return result.insertId;
  },
  findByBlockerId: async (blockerId) => {
    const [rows] = await db.execute('SELECT * FROM Bloqueos WHERE id_bloqueador = ?', [blockerId]);
    return rows;
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Bloqueos');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Bloqueos WHERE id_bloqueo = ?', [id]);
    return rows[0];
  },
  update: async (id, blockData) => {
    let query = 'UPDATE Bloqueos SET ';
    const params = [];
    const fields = [];

    if (blockData.blockerId) {
      fields.push('id_bloqueador = ?');
      params.push(blockData.blockerId);
    }
    if (blockData.blockedId) {
      fields.push('id_bloqueado = ?');
      params.push(blockData.blockedId);
    }

    query += fields.join(', ') + ' WHERE id_bloqueo = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Bloqueos WHERE id_bloqueo = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Bloqueo;