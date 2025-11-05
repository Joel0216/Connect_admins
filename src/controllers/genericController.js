const createCrudController = (Model, modelName) => {
  const getAll = async (req, res) => {
    try {
      const items = await Model.findAll();
      res.json(items);
    } catch (error) {
      console.error(`Error fetching ${modelName}s:`, error);
      res.status(500).json({ message: 'Server error' });
    }
  };

  const getById = async (req, res) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ message: `${modelName} not found` });
      }
      res.json(item);
    } catch (error) {
      console.error(`Error fetching ${modelName}:`, error);
      res.status(500).json({ message: 'Server error' });
    }
  };

  const update = async (req, res) => {
    try {
      const affectedRows = await Model.update(req.params.id, req.body);
      if (affectedRows === 0) {
        return res.status(404).json({ message: `${modelName} not found` });
      }
      res.json({ message: `${modelName} updated` });
    } catch (error) {
      console.error(`Error updating ${modelName}:`, error);
      res.status(500).json({ message: 'Server error' });
    }
  };

  const remove = async (req, res) => {
    try {
      const affectedRows = await Model.delete(req.params.id);
      if (affectedRows === 0) {
        return res.status(404).json({ message: `${modelName} not found` });
      }
      res.json({ message: `${modelName} deleted` });
    } catch (error) {
      console.error(`Error deleting ${modelName}:`, error);
      res.status(500).json({ message: 'Server error' });
    }
  };

  // No se incluye 'create' aquí porque su implementación varía más entre controladores.
  // Se puede añadir si se estandariza el mapeo de `req.body` a los datos del modelo.
  return { getAll, getById, update, delete: remove };
};

module.exports = createCrudController;