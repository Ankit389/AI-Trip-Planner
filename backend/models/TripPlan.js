// const { DataTypes } = require('sequelize');
// const { sequelize } = require('../config/database');

// const TripPlan = sequelize.define('TripPlan', {
//   id: {
//     type: DataTypes.UUID,
//     defaultValue: DataTypes.UUIDV4,
//     primaryKey: true,
//     allowNull: false
//   },
//   title: {
//     type: DataTypes.STRING(200),
//     allowNull: false,
//     validate: {
//       notEmpty: true,
//       len: [1, 200]
//     }
//   },
//   description: {
//     type: DataTypes.TEXT,
//     allowNull: true
//   },
//   start_date: {
//     type: DataTypes.DATE,
//     allowNull: true
//   },
//   end_date: {
//     type: DataTypes.DATE,
//     allowNull: true
//   },
//   budget: {
//     type: DataTypes.INTEGER,
//     allowNull: true,
//     defaultValue: 0,
//     validate: {
//       min: 0
//     }
//   },
//   status: {
//     type: DataTypes.ENUM('planning', 'confirmed', 'completed', 'cancelled'),
//     defaultValue: 'planning',
//     allowNull: false
//   },
//   places: {
//     type: DataTypes.JSONB, // Store array of place IDs and details
//     allowNull: true,
//     defaultValue: []
//   },
//   notes: {
//     type: DataTypes.TEXT,
//     allowNull: true
//   }
// }, {
//   tableName: 'trip_plans',
//   timestamps: true,
//   indexes: [
//     {
//       fields: ['user_id']
//     },
//     {
//       fields: ['status']
//     },
//     {
//       fields: ['start_date']
//     }
//   ]
// });

// module.exports = TripPlan;

// models/TripPlan.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const TripPlan = sequelize.define(
  "TripPlan",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    user_id: {
      // ✅ Added missing user_id column
      type: DataTypes.UUID,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [1, 200],
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    end_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    budget: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    status: {
      type: DataTypes.ENUM("planning", "confirmed", "completed", "cancelled"),
      defaultValue: "planning",
      allowNull: false,
    },
    places: {
      type: DataTypes.JSONB, // ✅ Works with PostgreSQL
      allowNull: true,
      defaultValue: [],
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "trip_plans",
    timestamps: true,
    indexes: [
      { fields: ["user_id"] }, // ✅ Now valid
      { fields: ["status"] },
      { fields: ["start_date"] },
    ],
  }
);

module.exports = TripPlan;
