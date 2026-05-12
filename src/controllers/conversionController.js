const { Conversion, Unit, Category } = require('../models');

const withRefs = [
  { model: Unit, as: 'fromUnit', attributes: ['id', 'code', 'name'] },
  { model: Unit, as: 'toUnit', attributes: ['id', 'code', 'name'] },
  { model: Category, as: 'category', attributes: ['id', 'code', 'name'] },
];

exports.list = async (req, res, next) => {
  try {
    const { categoryId, fromUnitId, toUnitId, fromCode, toCode } = req.query;
    const where = {};
    if (categoryId) where.categoryId = categoryId;
    if (fromUnitId) where.fromUnitId = fromUnitId;
    if (toUnitId) where.toUnitId = toUnitId;

    // Resolve fromCode / toCode if provided
    if (fromCode) {
      const u = await Unit.findOne({ where: { code: fromCode } });
      if (!u) return res.json({ success: true, count: 0, data: [] });
      where.fromUnitId = u.id;
    }
    if (toCode) {
      const u = await Unit.findOne({ where: { code: toCode } });
      if (!u) return res.json({ success: true, count: 0, data: [] });
      where.toUnitId = u.id;
    }

    const items = await Conversion.findAll({ where, include: withRefs, order: [['id', 'ASC']] });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    next(err);
  }
};

exports.get = async (req, res, next) => {
  try {
    const item = await Conversion.findByPk(req.params.id, { include: withRefs });
    if (!item) return res.status(404).json({ success: false, message: 'Conversion not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { categoryId, fromUnitId, toUnitId, factor, formula, example, notes } = req.body;
    if (fromUnitId === toUnitId) {
      return res.status(400).json({ success: false, message: 'fromUnitId and toUnitId must differ' });
    }
    const created = await Conversion.create({ categoryId, fromUnitId, toUnitId, factor, formula, example, notes });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const item = await Conversion.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Conversion not found' });
    const { factor, formula, example, notes, isActive } = req.body;
    await item.update({ factor, formula, example, notes, isActive });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const item = await Conversion.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Conversion not found' });
    await item.destroy();
    res.json({ success: true, message: 'Conversion deleted' });
  } catch (err) {
    next(err);
  }
};
