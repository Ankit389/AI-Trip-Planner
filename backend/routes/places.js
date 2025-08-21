const express = require('express');
const router = express.Router();
const {
  getAllPlaces,
  getPlaceById,
  createPlace,
  updatePlace,
  deletePlace,
  getPlacesByCity
} = require('../controllers/placeController');

// GET /api/places - Get all places
router.get('/', getAllPlaces);

// GET /api/places/city/:city - Get places by city (MUST come before /:id)
router.get('/city/:city', getPlacesByCity);

// GET /api/places/:id - Get single place by ID
router.get('/:id', getPlaceById);

// POST /api/places - Create new place
router.post('/', createPlace);

// PUT /api/places/:id - Update place
router.put('/:id', updatePlace);

// DELETE /api/places/:id - Delete place
router.delete('/:id', deletePlace);

module.exports = router; 