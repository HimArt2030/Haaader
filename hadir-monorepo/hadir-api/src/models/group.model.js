const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const { customAlphabet } = require('nanoid');

// Define a custom alphabet for a more readable invitation code
const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nanoid = customAlphabet(alphabet, 8); // Generate 8-character codes

class Group extends Model {}

Group.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  invitation_code: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    defaultValue: () => nanoid(), // Generate a unique code on creation
  },
  // The instructor_id foreign key will be added via associations
}, {
  sequelize,
  modelName: 'Group',
  tableName: 'groups',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Group;
