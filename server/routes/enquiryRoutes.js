
const express = require('express');
const router = express.Router();

const {
  createEnquiry,
  getFarmerEnquiries
} = require('../controllers/enquiryController');

const { protect } = require('../middleware/authMiddleware');

// Submit enquiry (buyer only)
router.post('/', protect, createEnquiry);

// View received enquiries (farmer only)
router.get('/farmer', protect, getFarmerEnquiries);

module.exports = router;
