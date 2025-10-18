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

// @desc    Join a group using an invitation code
// @route   POST /api/groups/join
// @access  Private (Student)
exports.joinGroup = async (req, res) => {
    const { invitationCode } = req.body;
    const studentId = req.user.id;

    if (!invitationCode) {
        return res.status(400).json({ message: 'Invitation code is required.' });
    }

    try {
        // 1. Find the group by the invitation code
        const group = await Group.findOne({ where: { invitation_code: invitationCode } });

        if (!group) {
            return res.status(404).json({ message: 'Group not found with this invitation code.' });
        }

        // 2. Check if the student is already a member
        const isMember = await group.hasUser(studentId);
        if (isMember) {
            return res.status(409).json({ message: 'You are already a member of this group.' });
        }

        // 3. Add the student to the group
        await group.addUser(studentId);

        res.status(200).json({ message: `Successfully joined group: ${group.name}` });

    } catch (error) {
        console.error('Error joining group:', error);
        res.status(500).json({ message: 'Server error while joining group.' });
    }
};
