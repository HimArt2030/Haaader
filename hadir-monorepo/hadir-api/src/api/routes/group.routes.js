const express = require('express');
const router = express.Router();
const groupController = require('../controllers/group.controller');
const { protect, isInstructor, isStudent } = require('../middlewares/auth.middleware');

// All routes in this file are protected.
router.use(protect);

// --- Instructor Routes ---
router.route('/')
  .post(isInstructor, groupController.createGroup)
  .get(isInstructor, groupController.getGroups);

// --- Student Routes ---
router.post('/join', isStudent, groupController.joinGroup);

module.exports = router;
