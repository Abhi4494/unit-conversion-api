const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Unit belongs to a Category.
 * toBaseFactor: multiply a value in THIS unit by this to get value in baseUnit of the category.
 *   e.g. 1 MT * 1000 = 1000 kg, so MT.toBaseFactor = 1000.
 *   e.g. 1 lb * 0.45359237 = 0.45359237 kg, so lb.toBaseFactor = 0.45359237.
 */
const Unit = sequelize.define(
  'Unit',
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
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      comment: 'Short code: kg, MT, lb, L, m3, GJ, kWh',
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    symbol: {
      type: DataTypes.STRING(20),
    },
    toBaseFactor: {
      type: DataTypes.DECIMAL(30, 15),
      allowNull: false,
      comment: 'Multiplier to convert this unit -> category base unit',
    },
    isBase: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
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
    tableName: 'units',
    indexes: [
      { unique: true, fields: ['categoryId', 'code'] },
    ],
  }
);

module.exports = Unit;
