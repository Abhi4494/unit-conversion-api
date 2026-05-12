const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Stores explicit from->to conversion entries as shown in the reference sheet:
 *   "1 MT = 1000 kg", "1 kg = 2.20462262 lb", etc.
 * Useful for:
 *   - Listing in an admin UI
 *   - Showing "How to calculate" formulas and worked examples
 *   - Direct lookup (fallback uses toBaseFactor calculation)
 */
const Conversion = sequelize.define(
  'Conversion',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'categories', key: 'id' },
      onDelete: 'CASCADE',
    },
    fromUnitId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'units', key: 'id' },
      onDelete: 'CASCADE',
    },
    toUnitId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'units', key: 'id' },
      onDelete: 'CASCADE',
    },
    factor: {
      type: DataTypes.DECIMAL(30, 15),
      allowNull: false,
      comment: 'value(to) = value(from) * factor',
    },
    formula: {
      type: DataTypes.STRING(255),
      comment: 'Plain text formula like "lb = MT x 2204.62262"',
    },
    example: {
      type: DataTypes.STRING(255),
      comment: 'Worked example like "5 MT x 1000 = 5,000 kg"',
    },
    notes: {
      type: DataTypes.TEXT,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'conversions',
    indexes: [
      { unique: true, fields: ['fromUnitId', 'toUnitId'] },
      { fields: ['categoryId'] },
    ],
  }
);

module.exports = Conversion;
