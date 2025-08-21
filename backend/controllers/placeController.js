const Place = require('../models/Place');
const { Op } = require('../config/database');

// Get all places
const getAllPlaces = async (req, res, next) => {
  try {
    const places = await Place.findAll({
      order: [['createdAt', 'DESC']]
    });
    
    res.status(200).json({
      success: true,
      count: places.length,
      data: places
    });
  } catch (error) {
    next(error);
  }
};

// Get single place by ID
const getPlaceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const place = await Place.findByPk(id);
    
    if (!place) {
      return res.status(404).json({
        success: false,
        message: `Place with ID ${id} not found`
      });
    }
    
    res.status(200).json({
      success: true,
      data: place
    });
  } catch (error) {
    next(error);
  }
};

// Create new place
const createPlace = async (req, res, next) => {
  try {
    const placeData = req.body;
    
    // Validate required fields
    const requiredFields = ['city', 'name', 'description', 'ticket_price', 'famous_for'];
    const missingFields = requiredFields.filter(field => !placeData[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`
      });
    }
    
    const place = await Place.create(placeData);
    
    res.status(201).json({
      success: true,
      message: 'Place created successfully',
      data: place
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors.map(err => ({
          field: err.path,
          message: err.message
        }))
      });
    }
    next(error);
  }
};

// Update place
const updatePlace = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const place = await Place.findByPk(id);
    
    if (!place) {
      return res.status(404).json({
        success: false,
        message: `Place with ID ${id} not found`
      });
    }
    
    await place.update(updateData);
    
    res.status(200).json({
      success: true,
      message: 'Place updated successfully',
      data: place
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors.map(err => ({
          field: err.path,
          message: err.message
        }))
      });
    }
    next(error);
  }
};

// Delete place
const deletePlace = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const place = await Place.findByPk(id);
    
    if (!place) {
      return res.status(404).json({
        success: false,
        message: `Place with ID ${id} not found`
      });
    }
    
    await place.destroy();
    
    res.status(200).json({
      success: true,
      message: 'Place deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get places by city
const getPlacesByCity = async (req, res, next) => {
  try {
    const { city } = req.params;
    
    const places = await Place.findAll({
      where: {
        city: {
          [Op.iLike]: `%${city}%`
        }
      },
      order: [['name', 'ASC']]
    });
    
    res.status(200).json({
      success: true,
      count: places.length,
      city: city,
      data: places
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPlaces,
  getPlaceById,
  createPlace,
  updatePlace,
  deletePlace,
  getPlacesByCity
}; 