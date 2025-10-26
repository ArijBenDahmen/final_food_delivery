const Product = require('../models/Product');
const Restaurant = require('../models/Restaurant');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('restaurant', 'name');
    
    res.status(200).json({ status: "1", payload: { count: products.length, data: products } });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Get products by restaurant
// @route   GET /api/products/restaurant/:restaurantId
// @access  Public
exports.getProductsByRestaurant = async (req, res) => {
  try {
    const products = await Product.find({ restaurant: req.params.restaurantId });
    
    res.status(200).json({ status: "1", payload: { count: products.length, data: products } });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('restaurant', 'name');
    
    if (!product) {
      return res.status(404).json({ status: "0", message: 'Product not found' });
    }

    res.status(200).json({ status: "1", payload: product });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private (Admin only - not implemented in this version)
exports.createProduct = async (req, res) => {
  try {
    // Check if restaurant exists
    const restaurant = await Restaurant.findById(req.body.restaurant);
    if (!restaurant) {
      return res.status(404).json({ status: "0", message: 'Restaurant not found' });
    }

    const product = await Product.create(req.body);

    res.status(201).json({ status: "1", payload: product });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Admin only - not implemented in this version)
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({ status: "0", message: 'Product not found' });
    }

    res.status(200).json({ status: "1", payload: product });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Admin only - not implemented in this version)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ status: "0", message: 'Product not found' });
    }

    await product.deleteOne();

    res.status(200).json({ status: "1", payload: {} });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};