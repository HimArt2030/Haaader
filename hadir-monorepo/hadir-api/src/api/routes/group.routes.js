const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendance.controller');

// In a real app, you would have middleware here to authenticate the user
// and verify they have permission to access this group (e.g., isInstructorOfGroup)

// @route   POST /api/groups/:groupId/sessions
// @desc    Create a new attendance session for a specific group
// @access  Private (Instructor)
router.post(
  '/:groupId/sessions',
  // isAuthenticated,
  // isInstructorOfGroup,
  attendanceController.createAttendanceSession
);

module.exports = router;
