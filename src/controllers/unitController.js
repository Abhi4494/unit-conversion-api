const { Unit, Category } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const { categoryId, categoryCode, active } = req.query;
    const where = {};
    if (active === 'true') where.isActive = true;
    if (active === 'false') where.isActive = false;
    if (categoryId) where.categoryId = categoryId;

    const include = [{ model: Category, as: 'category', attributes: ['id', 'code', 'name'] }];
    if (categoryCode) include[0].where = { code: categoryCode };

    const items = await Unit.findAll({ where, include, order: [['categoryId', 'ASC'], ['id', 'ASC']] });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    next(err);
  }
};

exports.get = async (req, res, next) => {
  try {
    const item = await Unit.findByPk(req.params.id, {
      include: [{ model: Category, as: 'category' }],
    });
    if (!item) return res.status(404).json({ success: false, message: 'Unit not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { categoryId, code, name, symbol, toBaseFactor, isBase, notes } = req.body;
    const cat = await Category.findByPk(categoryId);
    if (!cat) return res.status(400).json({ success: false, message: 'Invalid categoryId' });
    const created = await Unit.create({
      categoryId,
      code,
      name,
      symbol,
      toBaseFactor,
      isBase: !!isBase,
      notes,
    });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const item = await Unit.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Unit not found' });
    const { categoryId, code, name, symbol, toBaseFactor, isBase, notes, isActive } = req.body;
    await item.update({ categoryId, code, name, symbol, toBaseFactor, isBase, notes, isActive });
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const item = await Unit.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Unit not found' });
    await item.destroy();
    res.json({ success: true, message: 'Unit deleted' });
  } catch (err) {
    next(err);
  }
};
