const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Organization extends Model {}

Organization.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  subscription_plan: {
    type: DataTypes.STRING,
    defaultValue: 'free',
  }
}, {
  sequelize,
  modelName: 'Organization',
  tableName: 'organizations',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Organization;
