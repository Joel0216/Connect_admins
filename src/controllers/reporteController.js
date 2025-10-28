const Reporte = require('../models/Reporte');

exports.getAll = async (req, res) => {
  try {
    const reports = await Reporte.findAll();
    res.json(reports);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const report = await Reporte.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }
    res.json(report);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { id_reportante, id_reportado, motivo, descripcion_adicional } = req.body;
  try {
    const reportId = await Reporte.create({
      reporterId: id_reportante,
      reportedId: id_reportado,
      reason: motivo,
      description: descripcion_adicional,
    });
    res.status(201).json({ message: 'Report created', id: reportId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { id_reportante, id_reportado, motivo, descripcion_adicional } = req.body;
  try {
    const affectedRows = await Reporte.update(id, {
      reporterId: id_reportante,
      reportedId: id_reportado,
      reason: motivo,
      description: descripcion_adicional,
    });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Report not found' });
    }
    res.json({ message: 'Report updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await Reporte.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Report not found' });
    }
    res.json({ message: 'Report deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};