exports.protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const token = authHeader.split(' ')[1];
  // In real life, verify token here.
  if (token !== 'sample-token') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  req.user = { username: 'admin', role: 'admin' };
  next();
};

exports.authorize = (permission) => {
  return (req, res, next) => {
    // Simplified permission check
    if (req.user.role === 'admin') {
      return next();
    }
    return res.status(403).json({ message: 'Forbidden - insufficient permission' });
  };
};
