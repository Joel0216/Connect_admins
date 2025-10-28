const db = require('../config/db');

const Evento = {
  create: async (newEvent) => {
    const [result] = await db.execute(
      'INSERT INTO Eventos (titulo, descripcion, fecha_evento, lugar, id_organizador) VALUES (?, ?, ?, ?, ?)',
      [newEvent.title, newEvent.description, newEvent.eventDate, newEvent.location, newEvent.organizerId]
    );
    return result.insertId;
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Eventos');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Eventos WHERE id_evento = ?', [id]);
    return rows[0];
  },
  update: async (id, eventData) => {
    let query = 'UPDATE Eventos SET ';
    const params = [];
    const fields = [];

    if (eventData.title) {
      fields.push('titulo = ?');
      params.push(eventData.title);
    }
    if (eventData.description) {
      fields.push('descripcion = ?');
      params.push(eventData.description);
    }
    if (eventData.eventDate) {
      fields.push('fecha_evento = ?');
      params.push(eventData.eventDate);
    }
    if (eventData.location) {
      fields.push('lugar = ?');
      params.push(eventData.location);
    }
    if (eventData.organizerId) {
      fields.push('id_organizador = ?');
      params.push(eventData.organizerId);
    }

    query += fields.join(', ') + ' WHERE id_evento = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Eventos WHERE id_evento = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Evento;