const User = require('../models/User');
const { generateToken, verifyToken } = require('../config/jwt');

// @desc    Login user
// @route   POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    // Check for user
    const user = await User.findOne({ username }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Create token
    const token = generateToken(user._id);

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    });

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        initials: user.name.split(' ').map(n => n[0]).join('').toUpperCase(),
        permissions: user.permissions,
        avatarColor: user.avatarColor
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Verify token
// @route   GET /api/auth/verify
exports.verifyToken = async (req, res, next) => {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ valid: false });
    }

    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({ valid: false });
    }

    res.status(200).json({ 
      valid: true,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        initials: user.name.split(' ').map(n => n[0]).join('').toUpperCase(),
        permissions: user.permissions,
        avatarColor: user.avatarColor
      }
    });
  } catch (err) {
    res.status(401).json({ valid: false });
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
exports.logout = (req, res) => {
  res.clearCookie('token');
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};