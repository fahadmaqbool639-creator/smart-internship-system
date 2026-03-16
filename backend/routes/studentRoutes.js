const express = require('express');
const router = express.Router();
const {
  registerStudent,
  loginStudent,
  getStudentProfile,
  updateStudentProfile
} = require('../controllers/studentController');

const authMiddleware = require('../middleware/authMiddleware');

// Register
router.post('/register', registerStudent);

// Login
router.post('/login', loginStudent);

// Get Profile (protected)
router.get('/profile', authMiddleware, getStudentProfile);

// Update Profile (protected)
router.put('/profile', authMiddleware, updateStudentProfile);

module.exports = router;