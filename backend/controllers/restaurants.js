const Restaurant = require('../models/Restaurant');

// @desc    Get all restaurants
// @route   GET /api/restaurants
// @access  Public
exports.getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find();
    
    res.status(200).json({ status: "1", payload: { count: restaurants.length, data: restaurants } });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Get single restaurant
// @route   GET /api/restaurants/:id
// @access  Public
exports.getRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    
    if (!restaurant) {
      return res.status(404).json({ status: "0", message: 'Restaurant not found' });
    }

    res.status(200).json({ status: "1", payload: restaurant });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Create new restaurant
// @route   POST /api/restaurants
// @access  Private (Admin only - not implemented in this version)
exports.createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.create(req.body);

    res.status(201).json({ status: "1", payload: restaurant });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Update restaurant
// @route   PUT /api/restaurants/:id
// @access  Private (Admin only - not implemented in this version)
exports.updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!restaurant) {
      return res.status(404).json({ status: "0", message: 'Restaurant not found' });
    }

    res.status(200).json({ status: "1", payload: restaurant });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};

// @desc    Delete restaurant
// @route   DELETE /api/restaurants/:id
// @access  Private (Admin only - not implemented in this version)
exports.deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ status: "0", message: 'Restaurant not found' });
    }

    await restaurant.deleteOne();

    res.status(200).json({ status: "1", payload: {} });
  } catch (err) {
    res.status(400).json({ status: "0", message: err.message });
  }
};