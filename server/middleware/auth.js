const jwt = require('jsonwebtoken');
const { readDB } = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'jobportal_secret_key_2026';

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const db = readDB();
    const user = db.users.find(u => u._id === decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'Token is not valid' });
    }

    // Return user without password
    const { password, ...userWithoutPassword } = user;
    req.user = userWithoutPassword;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

const employerOnly = (req, res, next) => {
  if (req.user.role !== 'employer') {
    return res.status(403).json({ message: 'Access denied. Employer only.' });
  }
  next();
};

const seekerOnly = (req, res, next) => {
  if (req.user.role !== 'seeker') {
    return res.status(403).json({ message: 'Access denied. Job seeker only.' });
  }
  next();
};

module.exports = { auth, employerOnly, seekerOnly, JWT_SECRET };
