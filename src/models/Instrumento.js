const db = require('../config/db');

const Instrumento = {
  create: async (newInstrument) => {
    const [result] = await db.execute(
      'INSERT INTO Instrumentos (nombre, categoria) VALUES (?, ?)',
      [newInstrument.name, newInstrument.category]
    );
    return result.insertId;
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Instrumentos');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Instrumentos WHERE id_instrumento = ?', [id]);
    return rows[0];
  },
  update: async (id, instrumentData) => {
    let query = 'UPDATE Instrumentos SET ';
    const params = [];
    const fields = [];

    if (instrumentData.name) {
      fields.push('nombre = ?');
      params.push(instrumentData.name);
    }
    if (instrumentData.category) {
      fields.push('categoria = ?');
      params.push(instrumentData.category);
    }

    query += fields.join(', ') + ' WHERE id_instrumento = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Instrumentos WHERE id_instrumento = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Instrumento;