const express = require('express');
const router = express.Router();
const {
  createTripPlan,
  getUserTripPlans,
  getTripPlanById,
  updateTripPlan,
  deleteTripPlan,
  getTripPlanStats
} = require('../controllers/tripPlanController');
const { auth } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Trip plan CRUD operations
router.post('/', createTripPlan);
router.get('/', getUserTripPlans);
router.get('/stats', getTripPlanStats);
router.get('/:id', getTripPlanById);
router.put('/:id', updateTripPlan);
router.delete('/:id', deleteTripPlan);

module.exports = router; 