// The same CRUD operations work for both Mongoose models.
function createCrudController(Model, label) {
  const notFound = res => res.status(404).json({ error: label + ' not found' });

  return {
    async create(req, res) {
      const record = await Model.create(req.body);
      res.status(201).json(record);
    },
    async getAll(req, res) {
      const records = await Model.find().sort({ createdAt: -1 });
      res.status(200).json(records);
    },
    async getOne(req, res) {
      const record = await Model.findById(req.params.id);
      if (!record) return notFound(res);
      res.status(200).json(record);
    },
    async update(req, res) {
      // Save the document rather than bypassing schema validation.
      const record = await Model.findById(req.params.id);
      if (!record) return notFound(res);
      record.set(req.body);
      await record.save();
      res.status(200).json(record);
    },
    async remove(req, res) {
      const record = await Model.findByIdAndDelete(req.params.id);
      if (!record) return notFound(res);
      res.status(200).json({ message: label + ' deleted successfully' });
    }
  };
}

module.exports = createCrudController;
