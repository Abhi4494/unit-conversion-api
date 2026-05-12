// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const payload = {
    success: false,
    message: err.message || 'Internal server error',
  };

  // Sequelize validation
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    payload.message = err.errors?.map((e) => e.message).join('; ') || err.message;
    return res.status(400).json(payload);
  }

  if (process.env.NODE_ENV === 'development' && status === 500) {
    payload.stack = err.stack;
  }
  res.status(status).json(payload);
};

const notFound = (req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
};

module.exports = { errorHandler, notFound };
