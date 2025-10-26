const User = require('../models/User');

// @desc    Get user profile
// @route   GET /api/users/:id
// @access  Private
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ status: "0", message: 'User not found' });
    }

    res.status(200).json({ status: "1", payload: user });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/:id
// @access  Private
exports.updateUser = async (req, res) => {
  try {
    // Make sure user is updating their own profile
    if (req.params.id !== req.user.id.toString()) {
      return res.status(401).json({ status: "0", message: 'Not authorized to update this profile' });
    }

    const fieldsToUpdate = {
      name: req.body.name,
      phone: req.body.phone,
      address: req.body.address
    };

    const user = await User.findByIdAndUpdate(
      req.params.id,
      fieldsToUpdate,
      {
        new: true,
        runValidators: true
      }
    );

    if (!user) {
      return res.status(404).json({ status: "0", message: 'User not found' });
    }

    res.status(200).json({ status: "1", payload: user });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};