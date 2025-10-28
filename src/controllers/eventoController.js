const Evento = require('../models/Evento');

exports.getAll = async (req, res) => {
  try {
    const events = await Evento.findAll();
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const event = await Evento.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { titulo, descripcion, fecha_evento, lugar, id_organizador } = req.body;
  try {
    const eventId = await Evento.create({
      title: titulo,
      description: descripcion,
      eventDate: fecha_evento,
      location: lugar,
      organizerId: id_organizador,
    });
    res.status(201).json({ message: 'Event created', id: eventId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, fecha_evento, lugar, id_organizador } = req.body;
  try {
    const affectedRows = await Evento.update(id, {
      title: titulo,
      description: descripcion,
      eventDate: fecha_evento,
      location: lugar,
      organizerId: id_organizador,
    });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json({ message: 'Event updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await Evento.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json({ message: 'Event deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};