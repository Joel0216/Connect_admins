const db = require('../config/db');

const Mensaje = {
  create: async (newMessage) => {
    const [result] = await db.execute(
      'INSERT INTO Mensajes (id_remitente, id_destinatario, tipo, contenido) VALUES (?, ?, ?, ?)',
      [newMessage.senderId, newMessage.receiverId, newMessage.type, newMessage.content]
    );
    return result.insertId;
  },
  findBySenderAndReceiver: async (senderId, receiverId) => {
    const [rows] = await db.execute(
      'SELECT * FROM Mensajes WHERE (id_remitente = ? AND id_destinatario = ?) OR (id_remitente = ? AND id_destinatario = ?) ORDER BY fecha_envio ASC',
      [senderId, receiverId, receiverId, senderId]
    );
    return rows;
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Mensajes');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Mensajes WHERE id_mensaje = ?', [id]);
    return rows[0];
  },
  update: async (id, messageData) => {
    let query = 'UPDATE Mensajes SET ';
    const params = [];
    const fields = [];

    if (messageData.senderId) {
      fields.push('id_remitente = ?');
      params.push(messageData.senderId);
    }
    if (messageData.receiverId) {
      fields.push('id_destinatario = ?');
      params.push(messageData.receiverId);
    }
    if (messageData.type) {
      fields.push('tipo = ?');
      params.push(messageData.type);
    }
    if (messageData.content) {
      fields.push('contenido = ?');
      params.push(messageData.content);
    }
    if (messageData.estado_lectura !== undefined) {
      fields.push('estado_lectura = ?');
      params.push(messageData.estado_lectura);
    }

    query += fields.join(', ') + ' WHERE id_mensaje = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Mensajes WHERE id_mensaje = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Mensaje;