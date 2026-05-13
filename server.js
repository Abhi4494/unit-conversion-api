require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/models');

const PORT = process.env.PORT || 4000;
const BASE_PATH_ADMIN = app.locals.basePathAdmin || '';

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
      const root = `http://localhost:${PORT}${BASE_PATH_ADMIN}`;
      console.log(`🚀 Unit Conversion API running on ${root || `http://localhost:${PORT}`}`);
      console.log(`   Health: ${root}/health`);
      console.log(`   API:    ${root}/api`);
      console.log(`   Admin:  ${root}/admin.html`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
})();
