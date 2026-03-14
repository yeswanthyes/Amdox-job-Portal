const express = require('express');
const { readDB, writeDB } = require('../config/db');
const { auth } = require('../middleware/auth');
const upload = require('../middleware/upload');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Generic image upload middleware (avatar/banner)
const imageStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '..', 'uploads');
    require('fs').mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `img_${Date.now()}_${Math.floor(Math.random() * 10000)}${ext}`);
  }
});
const imageUpload = multer({
  storage: imageStorage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed'), false);
  }
});

// GET /api/users/profile
router.get('/profile', auth, async (req, res) => {
  try {
    const db = readDB();
    const user = db.users.find(u => u._id === req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/users/profile — extended fields
router.put('/profile', auth, async (req, res) => {
  try {
    const db = readDB();
    const index = db.users.findIndex(u => u._id === req.user._id);
    if (index === -1) return res.status(404).json({ message: 'User not found' });

    const allowedFields = [
      'name', 'phone', 'location', 'skills', 'experience', 'headline',
      'about', 'openToWork', 'contactEmail', 'contactLinkedin', 'contactWebsite',
      'companyName', 'companyDescription', 'companyWebsite'
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        db.users[index][field] = req.body[field];
      }
    });

    writeDB(db);
    const { password, ...userWithoutPassword } = db.users[index];
    res.json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/users/resume
router.post('/resume', auth, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const db = readDB();
    const index = db.users.findIndex(u => u._id === req.user._id);
    if (index === -1) return res.status(404).json({ message: 'User not found' });
    db.users[index].resume = req.file.filename;
    writeDB(db);
    res.json({ resume: req.file.filename, message: 'Resume uploaded successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/users/avatar  — profile photo
router.post('/avatar', auth, imageUpload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No image uploaded' });
    const db = readDB();
    const index = db.users.findIndex(u => u._id === req.user._id);
    if (index === -1) return res.status(404).json({ message: 'User not found' });
    db.users[index].avatar = req.file.filename;
    writeDB(db);
    res.json({ avatar: req.file.filename });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/users/banner — background banner photo
router.post('/banner', auth, imageUpload.single('banner'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No image uploaded' });
    const db = readDB();
    const index = db.users.findIndex(u => u._id === req.user._id);
    if (index === -1) return res.status(404).json({ message: 'User not found' });
    db.users[index].banner = req.file.filename;
    writeDB(db);
    res.json({ banner: req.file.filename });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
