const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// @route   POST /api/auth/register
// @desc    Register a new user, organization, and owner
// @access  Public
router.post('/register', authController.register);

module.exports = router;
