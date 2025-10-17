const { Group, User } = require('../../models');

// @desc    Create a new group
// @route   POST /api/groups
// @access  Private (Instructor)
exports.createGroup = async (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Group name is required.' });
  }

  try {
    const newGroup = await Group.create({
      name,
      description,
      instructor_id: req.user.id, // req.user is attached from the 'protect' middleware
    });

    res.status(201).json(newGroup);
  } catch (error) {
    console.error('Error creating group:', error);
    res.status(500).json({ message: 'Server error while creating group.' });
  }
};

// @desc    Get all groups for the logged-in instructor
// @route   GET /api/groups
// @access  Private (Instructor)
exports.getGroups = async (req, res) => {
  try {
    const groups = await Group.findAll({
      where: {
        instructor_id: req.user.id,
      },
      order: [['created_at', 'DESC']],
    });

    res.status(200).json(groups);
  } catch (error) {
    console.error('Error fetching groups:', error);
    res.status(500).json({ message: 'Server error while fetching groups.' });
  }
};
