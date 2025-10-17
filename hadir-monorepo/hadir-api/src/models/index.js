const sequelize = require('../config/database');
const User = require('./user.model');
const Role = require('./role.model');
const Organization = require('./organization.model');
const Group = require('./group.model');

// --- Define relationships ---

// User <-> Role (One-to-Many)
Role.hasMany(User, { foreignKey: { name: 'role_id', allowNull: false } });
User.belongsTo(Role, { foreignKey: { name: 'role_id', allowNull: false } });

// User <-> Organization (Many-to-One)
Organization.hasMany(User, { foreignKey: { name: 'organization_id', allowNull: false } });
User.belongsTo(Organization, { foreignKey: { name: 'organization_id', allowNull: false } });

// Organization <-> Owner (One-to-One)
User.hasOne(Organization, { as: 'OwnedOrganization', foreignKey: { name: 'owner_id' } });
Organization.belongsTo(User, { as: 'Owner', foreignKey: { name: 'owner_id' } });

// User (Instructor) <-> Group (One-to-Many)
User.hasMany(Group, { as: 'InstructedGroups', foreignKey: { name: 'instructor_id', allowNull: false } });
Group.belongsTo(User, { as: 'Instructor', foreignKey: { name: 'instructor_id', allowNull: false } });

// User (Student) <-> Group (Many-to-Many)
const GroupMember = sequelize.define('GroupMember', {}, { timestamps: false, tableName: 'group_members' });
User.belongsToMany(Group, { through: GroupMember, foreignKey: 'user_id' });
Group.belongsToMany(User, { through: GroupMember, foreignKey: 'group_id' });


const db = {
  sequelize,
  User,
  Role,
  Organization,
  Group,
  GroupMember,
};

module.exports = db;
