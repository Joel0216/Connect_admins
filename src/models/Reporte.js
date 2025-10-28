const db = require('../config/db');

const Reporte = {
  create: async (newReport) => {
    const [result] = await db.execute(
      'INSERT INTO Reportes (id_reportante, id_reportado, motivo, descripcion_adicional) VALUES (?, ?, ?, ?)',
      [newReport.reporterId, newReport.reportedId, newReport.reason, newReport.description]
    );
    return result.insertId;
  },
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM Reportes');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM Reportes WHERE id_reporte = ?', [id]);
    return rows[0];
  },
  update: async (id, reportData) => {
    let query = 'UPDATE Reportes SET ';
    const params = [];
    const fields = [];

    if (reportData.reporterId) {
      fields.push('id_reportante = ?');
      params.push(reportData.reporterId);
    }
    if (reportData.reportedId) {
      fields.push('id_reportado = ?');
      params.push(reportData.reportedId);
    }
    if (reportData.reason) {
      fields.push('motivo = ?');
      params.push(reportData.reason);
    }
    if (reportData.description) {
      fields.push('descripcion_adicional = ?');
      params.push(reportData.description);
    }

    query += fields.join(', ') + ' WHERE id_reporte = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM Reportes WHERE id_reporte = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Reporte;