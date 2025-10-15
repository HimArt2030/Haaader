const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database'); // I'll create this config file later

class Role extends Model {}

Role.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isIn: [['admin', 'instructor', 'student']],
    }
  }
}, {
  sequelize,
  modelName: 'Role',
  tableName: 'roles',
  timestamps: false, // No createdAt/updatedAt for roles
});

module.exports = Role;
