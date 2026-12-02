
const Enquiry = require('../models/Enquiry');
const Product = require('../models/Product');

// Submit an enquiry
const createEnquiry = async (req, res) => {
  try {
    const { productId, message } = req.body;

    if (!productId || !message) {
      return res.status(400).json({
        message: 'Product and message are required'
      });
    }

    if (req.user.role !== 'buyer') {
      return res.status(403).json({
        message: 'Only buyers can submit enquiries'
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    const enquiry = await Enquiry.create({
      buyerName: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      message,
      product: product._id,
      buyer: req.user._id,
      farmer: product.farmer
    });

    res.status(201).json({
      message: 'Enquiry submitted successfully',
      enquiry
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to submit enquiry',
      error: error.message
    });
  }
};

// Get enquiries received by a farmer
const getFarmerEnquiries = async (req, res) => {
  try {
    if (req.user.role !== 'farmer') {
      return res.status(403).json({
        message: 'Only farmers can view received enquiries'
      });
    }

    const enquiries = await Enquiry.find({
      farmer: req.user._id
    })
      .populate('product', 'name price category')
      .populate('buyer', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json(enquiries);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch enquiries',
      error: error.message
    });
  }
};

module.exports = {
  createEnquiry,
  getFarmerEnquiries
};
