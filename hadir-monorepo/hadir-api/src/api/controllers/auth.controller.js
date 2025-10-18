const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Organization, Role, sequelize } = require('../../models');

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
        role: user.role_id,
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

  if (!organizationName || !fullName || !email || !password) {
    return res.status(400).json({ message: 'Please provide all required fields.' });
  }

  const t = await sequelize.transaction();

  try {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      await t.rollback();
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const instructorRole = await Role.findOne({ where: { name: 'instructor' } });
    if (!instructorRole) {
        await t.rollback();
        return res.status(500).json({ message: 'Default role not found. Please contact support.' });
    }

    const newOrganization = await Organization.create({
      name: organizationName,
    }, { transaction: t });

    const newUser = await User.create({
      full_name: fullName,
      email: email,
      password_hash: passwordHash,
      role_id: instructorRole.id,
      organization_id: newOrganization.id,
    }, { transaction: t });

    newOrganization.owner_id = newUser.id;
    await newOrganization.save({ transaction: t });

    await t.commit();

    // Create JWT for the new user
    const payload = {
      user: {
        id: newUser.id,
        role: newUser.role_id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' },
      (err, token) => {
        if (err) throw err;
        res.status(201).json({
          message: 'Registration successful!',
          token,
          user: {
            id: newUser.id,
            fullName: newUser.full_name,
            email: newUser.email,
          },
        });
      }
    );

  } catch (error) {
    await t.rollback();
    console.error('Registration Error:', error);
    res.status(500).json({ message: 'Server error during registration.' });
  }
};
