const bcrypt = require('bcryptjs');
const { sequelize, User, Role, Organization } = require('../../models');

// @desc    Register a new user, organization, and owner
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  const { organizationName, fullName, email, password } = req.body;

  // 1. Basic Validation
  if (!organizationName || !fullName || !email || !password) {
    return res.status(400).json({ message: 'Please provide all required fields.' });
  }

  const t = await sequelize.transaction();

  try {
    // 2. Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      await t.rollback();
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    // 3. Hash the password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // 4. Find the 'instructor' role
    const instructorRole = await Role.findOne({ where: { name: 'instructor' } });
    if (!instructorRole) {
        // This is a server error, roles should be seeded in a real application
        await t.rollback();
        return res.status(500).json({ message: 'Default role not found. Please contact support.' });
    }

    // 5. Create the new Organization
    const newOrganization = await Organization.create({
      name: organizationName,
    }, { transaction: t });

    // 6. Create the new User
    const newUser = await User.create({
      full_name: fullName,
      email: email,
      password_hash: passwordHash,
      role_id: instructorRole.id,
      organization_id: newOrganization.id,
    }, { transaction: t });

    // 7. Link the new user as the owner of the organization
    newOrganization.owner_id = newUser.id;
    await newOrganization.save({ transaction: t });

    // 8. Commit the transaction
    await t.commit();

    // In a real app, you would generate a JWT here and send it to the user
    res.status(201).json({
      message: 'Registration successful!',
      user: {
        id: newUser.id,
        fullName: newUser.full_name,
        email: newUser.email,
      },
      organization: {
        id: newOrganization.id,
        name: newOrganization.name,
      }
    });

  } catch (error) {
    await t.rollback();
    console.error('Registration Error:', error);
    res.status(500).json({ message: 'Server error during registration.' });
  }
};
