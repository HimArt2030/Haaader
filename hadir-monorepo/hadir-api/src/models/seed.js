const Role = require('./role.model');

const seedRoles = async () => {
  try {
    // Check if roles already exist
    const count = await Role.count();
    if (count > 0) {
      console.log('Roles already exist in the database.');
      return;
    }

    // Create the default roles
    await Role.bulkCreate([
      { id: 1, name: 'admin' },
      { id: 2, name: 'instructor' },
      { id: 3, name: 'student' }
    ]);

    console.log('Default roles have been seeded successfully.');
  } catch (error) {
    console.error('Error seeding roles:', error);
  }
};

module.exports = seedRoles;
