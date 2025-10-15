const sequelize = require('../config/database');
const User = require('./user.model');
const Role = require('./role.model');
const Organization = require('./organization.model');

// Define relationships

// User <-> Role (One-to-Many)
Role.hasMany(User, { foreignKey: { name: 'role_id', allowNull: false } });
User.belongsTo(Role, { foreignKey: { name: 'role_id', allowNull: false } });

// User <-> Organization (Many-to-One)
Organization.hasMany(User, { foreignKey: { name: 'organization_id', allowNull: false } });
User.belongsTo(Organization, { foreignKey: { name: 'organization_id', allowNull: false } });

// Organization <-> Owner (One-to-One)
// This establishes a specific "owner" relationship, separate from the general user list.
User.hasOne(Organization, { as: 'OwnedOrganization', foreignKey: { name: 'owner_id' } });
Organization.belongsTo(User, { as: 'Owner', foreignKey: { name: 'owner_id' } });


const db = {
  sequelize,
  User,
  Role,
  Organization,
};

module.exports = db;
