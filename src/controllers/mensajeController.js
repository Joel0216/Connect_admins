const Mensaje = require('../models/Mensaje');

exports.getAll = async (req, res) => {
  try {
    const messages = await Mensaje.findAll();
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const message = await Mensaje.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.json(message);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { id_remitente, id_destinatario, tipo, contenido } = req.body;
  try {
    const messageId = await Mensaje.create({
      senderId: id_remitente,
      receiverId: id_destinatario,
      type: tipo,
      content: contenido,
    });
    res.status(201).json({ message: 'Message created', id: messageId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { id_remitente, id_destinatario, tipo, contenido, estado_lectura } = req.body;
  try {
    const affectedRows = await Mensaje.update(id, {
      senderId: id_remitente,
      receiverId: id_destinatario,
      type: tipo,
      content: contenido,
      estado_lectura: estado_lectura,
    });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.json({ message: 'Message updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await Mensaje.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.json({ message: 'Message deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};