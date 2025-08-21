-- AI Trip Planner Database Setup Script
-- Run this script in your PostgreSQL database to create the database

-- Create database (run this as superuser)
CREATE DATABASE ai_trip_planner;

-- Connect to the database
\c ai_trip_planner;

-- Create user (optional - replace 'your_username' with desired username)
-- CREATE USER your_username WITH PASSWORD 'your_password';

-- Grant privileges (optional)
-- GRANT ALL PRIVILEGES ON DATABASE ai_trip_planner TO your_username;

-- Note: The Sequelize ORM will automatically create the tables when you run the application
-- This script is just for initial database setup

-- To verify the database was created:
-- \l

-- To connect to the database:
-- \c ai_trip_planner

-- To see tables after running the app:
-- \dt

-- To see table structure:
-- \d places 