require('dotenv').config();
const { sequelize } = require('../models');

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
    console.log('✓ DB reset (all tables dropped and recreated). Run "npm run db:seed" to populate.');
    process.exit(0);
  } catch (e) {
    console.error('Reset failed:', e);
    process.exit(1);
  }
})();
