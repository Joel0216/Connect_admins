const db = require('../config/db');

const Genero = {
  create: async (newGenre) => {
    const [result] = await db.execute(
      'INSERT INTO Generos (nombre) VALUES (?)',
      [newGenre.name]
    );
    return result.insertId;
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Generos');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Generos WHERE id_genero = ?', [id]);
    return rows[0];
  },
  update: async (id, genreData) => {
    let query = 'UPDATE Generos SET ';
    const params = [];
    const fields = [];

    if (genreData.name) {
      fields.push('nombre = ?');
      params.push(genreData.name);
    }

    query += fields.join(', ') + ' WHERE id_genero = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Generos WHERE id_genero = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Genero;