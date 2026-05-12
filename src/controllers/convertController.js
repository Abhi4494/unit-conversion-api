const { convert, alcoholFromAbvHl, ApiError } = require('../utils/conversionEngine');

exports.convert = async (req, res, next) => {
  try {
    const value = req.body.value ?? req.query.value;
    const fromCode = req.body.fromCode ?? req.query.fromCode;
    const toCode = req.body.toCode ?? req.query.toCode;
    const chemicalCode = req.body.chemicalCode ?? req.query.chemicalCode;
    const result = await convert({ value, fromCode, toCode, chemicalCode });
    res.json({ success: true, data: result });
  } catch (err) {
    if (err instanceof ApiError) {
      return res.status(err.status).json({ success: false, message: err.message });
    }
    next(err);
  }
};

exports.batch = async (req, res, next) => {
  try {
    const items = req.body.items;
    if (!Array.isArray(items)) {
      return res.status(400).json({ success: false, message: 'items must be an array' });
    }
    const results = await Promise.all(
      items.map(async (it, idx) => {
        try {
          const r = await convert(it);
          return { index: idx, success: true, ...r };
        } catch (e) {
          return { index: idx, success: false, message: e.message };
        }
      })
    );
    res.json({ success: true, count: results.length, data: results });
  } catch (err) {
    next(err);
  }
};

exports.alcohol = async (req, res, next) => {
  try {
    const { abvPercent, volumeHl, ethanolCode } = { ...req.query, ...req.body };
    const out = await alcoholFromAbvHl({ abvPercent, volumeHl, ethanolCode });
    res.json({ success: true, data: out });
  } catch (err) {
    if (err instanceof ApiError) {
      return res.status(err.status).json({ success: false, message: err.message });
    }
    next(err);
  }
};
