require('dotenv').config();
const { sequelize } = require('../models');

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('✓ Sequelize sync complete');
    process.exit(0);
  } catch (e) {
    console.error('Sync failed:', e);
    process.exit(1);
  }
})();
