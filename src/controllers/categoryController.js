const { Category, Unit } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const { active } = req.query;
    const where = {};
    if (active === 'true') where.isActive = true;
    if (active === 'false') where.isActive = false;
    const items = await Category.findAll({
      where,
      order: [['id', 'ASC']],
      include: [{ model: Unit, as: 'units', attributes: ['id', 'code', 'name', 'isBase'] }],
    });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    next(err);
  }
};

exports.get = async (req, res, next) => {
  try {
    const item = await Category.findByPk(req.params.id, {
      include: [{ model: Unit, as: 'units' }],
    });
    if (!item) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { code, name, baseUnitCode, description } = req.body;
    const created = await Category.create({ code, name, baseUnitCode, description });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const item = await Category.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Category not found' });
    const { code, name, baseUnitCode, description, isActive } = req.body;
    await item.update({ code, name, baseUnitCode, description, isActive });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const item = await Category.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Category not found' });
    await item.destroy();
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) {
    next(err);
  }
};
