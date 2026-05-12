const jwt = require('jsonwebtoken');
const { User } = require('../models');

const signToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(409).json({ success: false, message: 'Email already in use' });
    }
    // Only an admin can create another admin; otherwise force role=user
    let finalRole = 'user';
    if (role === 'admin' && req.user && req.user.role === 'admin') {
      finalRole = 'admin';
    }
    const user = await User.create({ name, email, password, role: finalRole });
    const token = signToken(user);
    res.status(201).json({ success: true, data: { user: user.toSafeJSON(), token } });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user || !user.isActive) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const ok = await user.checkPassword(password);
    if (!ok) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const token = signToken(user);
    res.json({ success: true, data: { user: user.toSafeJSON(), token } });
  } catch (err) {
    next(err);
  }
};

exports.me = async (req, res) => {
  res.json({ success: true, data: req.user.toSafeJSON() });
};
