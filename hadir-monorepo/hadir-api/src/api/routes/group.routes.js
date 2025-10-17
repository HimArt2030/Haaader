const express = require('express');
const router = express.Router();
const groupController = require('../controllers/group.controller');
const { protect, isInstructor } = require('../middlewares/auth.middleware');

// All routes in this file are protected and require the user to be an instructor.
router.use(protect, isInstructor);

// Define the routes
router.route('/')
  .post(groupController.createGroup)
  .get(groupController.getGroups);

module.exports = router;
