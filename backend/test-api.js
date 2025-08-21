const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
const PLACES_URL = `${BASE_URL}/places`;

// Test data for creating a new place
const testPlace = {
  city: 'Jaipur',
  name: 'Hawa Mahal',
  description: 'The Hawa Mahal is a palace in Jaipur, India. Built from red and pink sandstone, it is on the edge of the City Palace, Jaipur, and extends to the Zenana, or women\'s chambers.',
  image_url: 'https://example.com/hawa-mahal.jpg',
  video_url: 'https://example.com/hawa-mahal-video.mp4',
  ticket_price: 200,
  famous_for: 'Unique honeycomb structure with 953 windows'
};

// Colors for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

const log = (color, message) => {
  console.log(`${color}${message}${colors.reset}`);
};

// Test functions
const testHealthCheck = async () => {
  try {
    log(colors.blue, '🏥 Testing health check...');
    const response = await axios.get('http://localhost:5000/health');
    log(colors.green, `✅ Health check passed: ${response.data.message}`);
    return true;
  } catch (error) {
    log(colors.red, `❌ Health check failed: ${error.message}`);
    return false;
  }
};

const testGetAllPlaces = async () => {
  try {
    log(colors.blue, '📋 Testing GET /places...');
    const response = await axios.get(PLACES_URL);
    log(colors.green, `✅ Get all places passed: Found ${response.data.count} places`);
    return response.data.data;
  } catch (error) {
    log(colors.red, `❌ Get all places failed: ${error.message}`);
    return null;
  }
};

const testCreatePlace = async () => {
  try {
    log(colors.blue, '➕ Testing POST /places...');
    const response = await axios.post(PLACES_URL, testPlace);
    log(colors.green, `✅ Create place passed: ${response.data.message}`);
    return response.data.data.id;
  } catch (error) {
    log(colors.red, `❌ Create place failed: ${error.message}`);
    return null;
  }
};

const testGetPlaceById = async (id) => {
  try {
    log(colors.blue, `🔍 Testing GET /places/${id}...`);
    const response = await axios.get(`${PLACES_URL}/${id}`);
    log(colors.green, `✅ Get place by ID passed: ${response.data.data.name}`);
    return true;
  } catch (error) {
    log(colors.red, `❌ Get place by ID failed: ${error.message}`);
    return false;
  }
};

const testUpdatePlace = async (id) => {
  try {
    log(colors.blue, `✏️  Testing PUT /places/${id}...`);
    const updateData = { ticket_price: 250 };
    const response = await axios.put(`${PLACES_URL}/${id}`, updateData);
    log(colors.green, `✅ Update place passed: ${response.data.message}`);
    return true;
  } catch (error) {
    log(colors.red, `❌ Update place failed: ${error.message}`);
    return false;
  }
};

const testGetPlacesByCity = async () => {
  try {
    log(colors.blue, '🏙️  Testing GET /places/city/Delhi...');
    const response = await axios.get(`${PLACES_URL}/city/Delhi`);
    log(colors.green, `✅ Get places by city passed: Found ${response.data.count} places in Delhi`);
    return true;
  } catch (error) {
    log(colors.red, `❌ Get places by city failed: ${error.message}`);
    return false;
  }
};

const testDeletePlace = async (id) => {
  try {
    log(colors.blue, `🗑️  Testing DELETE /places/${id}...`);
    const response = await axios.delete(`${PLACES_URL}/${id}`);
    log(colors.green, `✅ Delete place passed: ${response.data.message}`);
    return true;
  } catch (error) {
    log(colors.red, `❌ Delete place failed: ${error.message}`);
    return false;
  }
};

// Main test runner
const runTests = async () => {
  log(colors.yellow, '🚀 Starting API Tests...\n');
  
  // Test health check first
  const healthOk = await testHealthCheck();
  if (!healthOk) {
    log(colors.red, '❌ Server is not running. Please start the server first with: npm run dev');
    return;
  }
  
  log(colors.yellow, '\n📊 Running API Tests...\n');
  
  // Test all endpoints
  const places = await testGetAllPlaces();
  await testGetPlacesByCity();
  
  const newPlaceId = await testCreatePlace();
  if (newPlaceId) {
    await testGetPlaceById(newPlaceId);
    await testUpdatePlace(newPlaceId);
    await testDeletePlace(newPlaceId);
  }
  
  log(colors.yellow, '\n🎉 API Tests Completed!');
};

// Run tests if this file is executed directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = {
  testHealthCheck,
  testGetAllPlaces,
  testCreatePlace,
  testGetPlaceById,
  testUpdatePlace,
  testGetPlacesByCity,
  testDeletePlace
}; 