const TripPlan = require('../models/TripPlan');
const User = require('../models/User');
const { sequelize } = require('../config/database');

// Create new trip plan
const createTripPlan = async (req, res, next) => {
  try {
    const { title, description, start_date, end_date, budget, places, notes } = req.body;
    const userId = req.userId;

    // Validate required fields
    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Trip plan title is required'
      });
    }

    // Create trip plan
    const tripPlan = await TripPlan.create({
      title,
      description,
      start_date: start_date ? new Date(start_date) : null,
      end_date: end_date ? new Date(end_date) : null,
      budget: budget || 0,
      places: places || [],
      notes,
      user_id: userId
    });

    res.status(201).json({
      success: true,
      message: 'Trip plan created successfully',
      data: tripPlan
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

// Get all trip plans for a user
const getUserTripPlans = async (req, res, next) => {
  try {
    const userId = req.userId;
    const { status, limit = 20, offset = 0 } = req.query;

    // Build where clause
    const whereClause = { user_id: userId };
    if (status && status !== 'all') {
      whereClause.status = status;
    }

    // Get trip plans with pagination
    const tripPlans = await TripPlan.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: tripPlans.rows,
      count: tripPlans.count,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: tripPlans.count
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get single trip plan by ID
const getTripPlanById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const tripPlan = await TripPlan.findOne({
      where: { id, user_id: userId }
    });

    if (!tripPlan) {
      return res.status(404).json({
        success: false,
        message: 'Trip plan not found'
      });
    }

    res.status(200).json({
      success: true,
      data: tripPlan
    });

  } catch (error) {
    next(error);
  }
};

// Update trip plan
const updateTripPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const updateData = req.body;

    // Find trip plan
    const tripPlan = await TripPlan.findOne({
      where: { id, user_id: userId }
    });

    if (!tripPlan) {
      return res.status(404).json({
        success: false,
        message: 'Trip plan not found'
      });
    }

    // Convert date strings to Date objects if provided
    if (updateData.start_date) {
      updateData.start_date = new Date(updateData.start_date);
    }
    if (updateData.end_date) {
      updateData.end_date = new Date(updateData.end_date);
    }

    // Update trip plan
    await tripPlan.update(updateData);

    res.status(200).json({
      success: true,
      message: 'Trip plan updated successfully',
      data: tripPlan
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

// Delete trip plan
const deleteTripPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const tripPlan = await TripPlan.findOne({
      where: { id, user_id: userId }
    });

    if (!tripPlan) {
      return res.status(404).json({
        success: false,
        message: 'Trip plan not found'
      });
    }

    await tripPlan.destroy();

    res.status(200).json({
      success: true,
      message: 'Trip plan deleted successfully'
    });

  } catch (error) {
    next(error);
  }
};

// Get trip plan statistics for user
const getTripPlanStats = async (req, res, next) => {
  try {
    const userId = req.userId;

    const stats = await TripPlan.findAll({
      where: { user_id: userId },
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['status']
    });

    const totalPlans = await TripPlan.count({
      where: { user_id: userId }
    });

    const totalBudget = await TripPlan.sum('budget', {
      where: { user_id: userId }
    });

    res.status(200).json({
      success: true,
      data: {
        totalPlans,
        totalBudget: totalBudget || 0,
        statusBreakdown: stats
      }
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTripPlan,
  getUserTripPlans,
  getTripPlanById,
  updateTripPlan,
  deleteTripPlan,
  getTripPlanStats
}; 