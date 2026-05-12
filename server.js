require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/models');

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✓ MySQL connection established');

    // Auto-sync (in production prefer migrations). Set DB_SYNC=false to skip.
    if (process.env.DB_SYNC !== 'false') {
      await sequelize.sync();
      console.log('✓ Models synced');
    }

    app.listen(PORT, () => {
      console.log(`🚀 Unit Conversion API running on http://localhost:${PORT}`);
      console.log(`   Health: http://localhost:${PORT}/health`);
      console.log(`   API:    http://localhost:${PORT}/api`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
})();
