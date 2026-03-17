const Company = require('../models/Company');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register Company
const registerCompany = async (req, res) => {
  try {
    const { companyName, email, password, industry, description, website, location } = req.body;

    const existingCompany = await Company.findOne({ email });
    if (existingCompany) {
      return res.status(400).json({ message: 'Company already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const company = new Company({
      companyName, email,
      password: hashedPassword,
      industry, description,
      website, location
    });

    await company.save();

    const token = jwt.sign({ id: company._id, type: 'company' }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.status(201).json({ message: 'Company registered successfully', token });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Login Company
const loginCompany = async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });
    if (!company) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, company.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: company._id, type: 'company' }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.status(200).json({ message: 'Login successful', token });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Company Profile
const getCompanyProfile = async (req, res) => {
  try {
    const company = await Company.findById(req.company.id).select('-password');
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.status(200).json(company);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update Company Profile
const updateCompanyProfile = async (req, res) => {
  try {
    const { companyName, industry, description, website, location } = req.body;

    const updatedCompany = await Company.findByIdAndUpdate(
      req.company.id,
      { companyName, industry, description, website, location },
      { new: true }
    ).select('-password');

    res.status(200).json({ message: 'Profile updated successfully', updatedCompany });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  registerCompany,
  loginCompany,
  getCompanyProfile,
  updateCompanyProfile
};