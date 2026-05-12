const sequelize = require('../config/database');

const User = require('./User');
const Category = require('./Category');
const Unit = require('./Unit');
const Conversion = require('./Conversion');
const Chemical = require('./Chemical');

// Associations
Category.hasMany(Unit, { foreignKey: 'categoryId', as: 'units', onDelete: 'CASCADE' });
Unit.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

Category.hasMany(Conversion, { foreignKey: 'categoryId', as: 'conversions', onDelete: 'CASCADE' });
Conversion.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

Unit.hasMany(Conversion, { foreignKey: 'fromUnitId', as: 'conversionsFrom' });
Unit.hasMany(Conversion, { foreignKey: 'toUnitId', as: 'conversionsTo' });
Conversion.belongsTo(Unit, { foreignKey: 'fromUnitId', as: 'fromUnit' });
Conversion.belongsTo(Unit, { foreignKey: 'toUnitId', as: 'toUnit' });

module.exports = {
  sequelize,
  User,
  Category,
  Unit,
  Conversion,
  Chemical,
};
