const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../../models');

// @desc    Login a user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  const { email, password } = req.body;

  // 1. Basic Validation
  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide email and password.' });
  }

  try {
    // 2. Find user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' }); // Unauthorized
    }

    // 3. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' }); // Unauthorized
    }

    // 4. User is authenticated, create JWT
    const payload = {
      user: {
        id: user.id,
        role: user.role_id, // In a real app, you might want to include the role name
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' },
      (err, token) => {
        if (err) throw err;
        res.json({
          message: 'Login successful!',
          token,
        });
      }
    );

  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Server error during login.' });
  }
};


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
