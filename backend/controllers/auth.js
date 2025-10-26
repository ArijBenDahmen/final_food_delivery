const User = require('../models/User');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    console.log('➡️ POST /api/sign_up or /api/signup - body:', req.body);
    // Accept both 'mobile' (frontend) and 'phone' (backend) field names
    const { name, email, password } = req.body;
    const phone = req.body.mobile || req.body.phone;
    let address = req.body.address || {};
    // If frontend passed address as a string, store it as address.street
    if (typeof address === 'string') {
      address = { street: address };
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ status: "0", message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      phone,
      address
    });

    // Return response shaped for frontend: { status: "1", payload: {...} }
    const payload = {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address
    };

    return res.status(201).json({ status: "1", payload });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    console.log('➡️ POST /api/login - body:', req.body);
    const { email, password } = req.body;

    // Validate email & password
    if (!email || !password) {
      return res.status(400).json({ status: "0", message: 'Please provide an email and password' });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ status: "0", message: 'Invalid credentials' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ status: "0", message: 'Invalid credentials' });
    }

    // Return response shaped for frontend
    const payload = {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address
    };

    return res.status(200).json({ status: "1", payload });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    return res.status(200).json({ status: "1", payload: user });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Log user out / clear cookie
// @route   GET /api/auth/logout
// @access  Private
exports.logout = async (req, res) => {
  res.status(200).json({ status: "1", message: 'User logged out successfully' });
};

// Get token from model, create cookie and send response
// NOTE: token based responses are not required by the frontend template; the
// frontend expects a { status: "1", payload: {...} } shape. If you need to
// include tokens later, add them to the payload.