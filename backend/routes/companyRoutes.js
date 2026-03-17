const express = require('express');
const router = express.Router();
const {
  registerCompany,
  loginCompany,
  getCompanyProfile,
  updateCompanyProfile
} = require('../controllers/companyController');

const companyAuthMiddleware = require('../middleware/companyAuthMiddleware');

// Register
router.post('/register', registerCompany);

// Login
router.post('/login', loginCompany);

// Get Profile (protected)
router.get('/profile', companyAuthMiddleware, getCompanyProfile);

// Update Profile (protected)
router.put('/profile', companyAuthMiddleware, updateCompanyProfile);

module.exports = router;