
const express = require('express');
const router = express.Router();

const {
  getProducts,
  addProduct,
  getMyProducts,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

const { protect } = require('../middleware/authMiddleware');
const { farmerOnly } = require('../middleware/roleMiddleware');

// Public route
router.get('/', getProducts);

// Farmer-only routes
router.post('/', protect, farmerOnly, addProduct);
router.get('/my-products', protect, farmerOnly, getMyProducts);
router.put('/:id', protect, farmerOnly, updateProduct);
router.delete('/:id', protect, farmerOnly, deleteProduct);

module.exports = router;
