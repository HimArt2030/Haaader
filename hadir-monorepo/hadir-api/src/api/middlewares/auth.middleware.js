const jwt = require('jsonwebtoken');
const { User } = require('../../models');

// Middleware to protect routes
exports.protect = async (req, res, next) => {
  let token;

  // Check for token in the Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to the request object
      req.user = await User.findByPk(decoded.user.id, {
        attributes: { exclude: ['password_hash'] } // Don't include the password hash
      });

      if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Middleware to check for instructor role
exports.isInstructor = (req, res, next) => {
    // We get role_id from the user object attached in the protect middleware
    // In a real app, you might check against a Role model: if (req.user.Role.name === 'instructor')
  if (req.user && req.user.role_id === 2) { // Assuming role_id 2 is for 'instructor'
    next();
  } else {
    res.status(403).json({ message: 'Access denied. Instructor role required.' }); // Forbidden
  }
};

// Middleware to check for student role
exports.isStudent = (req, res, next) => {
  if (req.user && req.user.role_id === 3) { // Assuming role_id 3 is for 'student'
    next();
  } else {
    res.status(403).json({ message: 'Access denied. Student role required.' }); // Forbidden
  }
};
