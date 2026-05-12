const { Chemical } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const items = await Chemical.findAll({ order: [['name', 'ASC']] });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    next(err);
  }
};

exports.get = async (req, res, next) => {
  try {
    const item = await Chemical.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Chemical not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { code, name, temperatureC, densityKgPerL, densityKgPerM3, densityLbPerUSGal, notes } = req.body;
    const item = await Chemical.create({
      code,
      name,
      temperatureC,
      densityKgPerL,
      densityKgPerM3: densityKgPerM3 != null ? densityKgPerM3 : Number(densityKgPerL) * 1000,
      densityLbPerUSGal,
      notes,
    });
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const item = await Chemical.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Chemical not found' });
    const fields = ['code', 'name', 'temperatureC', 'densityKgPerL', 'densityKgPerM3', 'densityLbPerUSGal', 'notes', 'isActive'];
    const update = {};
    fields.forEach((f) => { if (req.body[f] !== undefined) update[f] = req.body[f]; });
    await item.update(update);
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const item = await Chemical.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Chemical not found' });
    await item.destroy();
    res.json({ success: true, message: 'Chemical deleted' });
  } catch (err) {
    next(err);
  }
};
