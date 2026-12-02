
const Product = require('../models/Product');

// Get all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('farmer', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch products',
      error: error.message
    });
  }
};

// Add a product
const addProduct = async (req, res) => {
  try {
    const { name, category, price, quantity, unit, location } = req.body;

    if (!name || !category || !price || !quantity || !location) {
      return res.status(400).json({
        message: 'All product fields are required'
      });
    }

    const product = await Product.create({
      name,
      category,
      price,
      quantity,
      unit: unit || 'kg',
      location,
      farmer: req.user._id
    });

    res.status(201).json({
      message: 'Product added successfully',
      product
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to add product',
      error: error.message
    });
  }
};

// Get farmer's own products
const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({
      farmer: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch your products',
      error: error.message
    });
  }
};

// Update a product
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      farmer: req.user._id
    });

    if (!product) {
      return res.status(404).json({
        message: 'Product not found or access denied'
      });
    }

    const allowedFields = [
      'name',
      'category',
      'price',
      'quantity',
      'unit',
      'location'
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    await product.save();

    res.status(200).json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update product',
      error: error.message
    });
  }
};

// Delete a product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      farmer: req.user._id
    });

    if (!product) {
      return res.status(404).json({
        message: 'Product not found or access denied'
      });
    }

    res.status(200).json({
      message: 'Product deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete product',
      error: error.message
    });
  }
};

module.exports = {
  getProducts,
  addProduct,
  getMyProducts,
  updateProduct,
  deleteProduct
};
