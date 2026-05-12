const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * A Category groups units of the same dimension (Mass, Volume, Energy, ...).
 * baseUnitCode points to the canonical unit (e.g. "kg" for Mass, "L" for Volume).
 * Every unit in the category stores a `toBaseFactor` that converts it to baseUnit.
 */
const Category = sequelize.define(
  'Category',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      comment: 'Short slug like MASS, VOLUME, ENERGY',
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    baseUnitCode: {
      type: DataTypes.STRING(50),
      allowNull: false,
      comment: 'Canonical unit code used as the conversion pivot',
    },
    description: {
      type: DataTypes.TEXT,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'categories',
  }
);

module.exports = Category;
