const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Beneficiary = sequelize.define('Beneficiary', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category: {
    type: DataTypes.ENUM('Orphan', 'Disabled', 'Elderly', 'Low Income', 'Refugee'),
    allowNull: false,
  },
  supportType: {
    type: DataTypes.ENUM('Education', 'Medical', 'Food', 'Shelter', 'Financial'),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('Active', 'Inactive'),
    defaultValue: 'Active',
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  timestamps: true,
});

module.exports = Beneficiary;
