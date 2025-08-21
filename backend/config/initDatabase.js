const { sequelize } = require("./database");
const Place = require("../models/Place");
const User = require("../models/User");
const TripPlan = require("../models/TripPlan");

const initDatabase = async () => {
  try {
    // Sync all models with database
    await sequelize.sync({ force: false, alter: true });
    console.log("✅ Database synchronized successfully");

    // Check if places table has data, if not add sample data
    const placeCount = await Place.count();

    if (placeCount === 0) {
      console.log("📝 Adding sample places data...");

      const samplePlaces = [
        {
          city: "Delhi",
          name: "Lotus Temple",
          description:
            "The Lotus Temple, located in Delhi, India, is a Bahá'í House of Worship that was dedicated in December 1986. Notable for its flowerlike shape, it has become a prominent attraction in the city.",
          image_url: "https://example.com/lotus-temple.jpg",
          video_url: "https://example.com/lotus-temple-video.mp4",
          ticket_price: 0,
          famous_for:
            "Unique lotus-shaped architecture and spiritual significance",
        },
        {
          city: "Delhi",
          name: "Red Fort",
          description:
            "The Red Fort is a historic fort in the city of Delhi in India. It was the main residence of the Mughal Emperors for nearly 200 years, until 1857.",
          image_url: "https://example.com/red-fort.jpg",
          video_url: "https://example.com/red-fort-video.mp4",
          ticket_price: 500,
          famous_for: "Mughal architecture and historical significance",
        },
        {
          city: "Mumbai",
          name: "Gateway of India",
          description:
            "The Gateway of India is an arch-monument built in the early 20th century in the city of Mumbai, India. It was erected to commemorate the landing of King-Emperor George V.",
          image_url: "https://example.com/gateway-india.jpg",
          video_url: "https://example.com/gateway-india-video.mp4",
          ticket_price: 0,
          famous_for: "Colonial architecture and waterfront location",
        },
      ];

      await Place.bulkCreate(samplePlaces);
      console.log(`✅ Added ${samplePlaces.length} sample places`);
    } else {
      console.log(`📊 Database already contains ${placeCount} places`);
    }

    // Check if users table has data
    const userCount = await User.count();
    console.log(`👥 Users table has ${userCount} records`);

    // Check if trip plans table is ready
    const tripPlanCount = await TripPlan.count();
    console.log(`🗺️ Trip plans table has ${tripPlanCount} records`);
  } catch (error) {
    console.error("❌ Error initializing database:", error);
    throw error;
  }
};

module.exports = { initDatabase };
