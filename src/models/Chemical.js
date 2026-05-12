const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Density bridge between mass and volume.
 *   Mass (kg) = Volume (L) x rho (kg/L)
 *   Volume (L) = Mass (kg) / rho (kg/L)
 */
const Chemical = sequelize.define(
  'Chemical',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    code: {
      type: DataTypes.STRING(80),
      allowNull: false,
      unique: true,
      comment: 'Slug like ETHANOL_100, METHANOL, WATER_20C',
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    temperatureC: {
      type: DataTypes.DECIMAL(6, 2),
      comment: 'Reference temperature in Celsius',
    },
    densityKgPerL: {
      type: DataTypes.DECIMAL(20, 10),
      allowNull: false,
      comment: 'rho in kg/L (numerically same as g/cm^3)',
    },
    densityKgPerM3: {
      type: DataTypes.DECIMAL(20, 6),
    },
    densityLbPerUSGal: {
      type: DataTypes.DECIMAL(20, 10),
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
    tableName: 'chemicals',
  }
);

module.exports = Chemical;
