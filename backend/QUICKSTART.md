# 🚀 Quick Start Guide

Get your AI Trip Planner backend running in 5 minutes!

## ⚡ Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Database
```bash
# Create PostgreSQL database
createdb ai_trip_planner

# Or use the SQL script
psql -U postgres -f setup-db.sql
```

### 3. Configure Environment
```bash
# Copy environment template
cp env.example .env

# Edit .env with your database credentials
DB_USER=your_username
DB_PASSWORD=your_password
```

### 4. Start the Server
```bash
# Development mode (auto-restart)
npm run dev

# Production mode
npm start
```

### 5. Test the API
```bash
# Test all endpoints
npm test

# Or test manually
curl http://localhost:5000/health
curl http://localhost:5000/api/places
```

## 🎯 What You Get

- ✅ Express.js server running on port 5000
- ✅ PostgreSQL database with places table
- ✅ RESTful API for CRUD operations
- ✅ Sample data (Lotus Temple, Red Fort, Gateway of India)
- ✅ Auto-restart with nodemon
- ✅ Comprehensive error handling

## 🔗 API Endpoints

- `GET /health` - Server status
- `GET /api/places` - All places
- `GET /api/places/:id` - Place by ID
- `POST /api/places` - Create place
- `PUT /api/places/:id` - Update place
- `DELETE /api/places/:id` - Delete place
- `GET /api/places/city/:city` - Places by city

## 🆘 Troubleshooting

**Server won't start?**
- Check if PostgreSQL is running
- Verify database credentials in `.env`
- Ensure database `ai_trip_planner` exists

**Database connection failed?**
- Check PostgreSQL service status
- Verify host, port, username, password
- Test connection: `psql -h localhost -U your_username -d ai_trip_planner`

**Port already in use?**
- Change PORT in `.env` file
- Or kill process using port 5000

## 📱 Next Steps

1. **Frontend Integration** - Connect your React frontend
2. **Authentication** - Add user login/signup
3. **File Upload** - Handle image/video uploads
4. **Search & Filter** - Add advanced search features
5. **Reviews & Ratings** - Add user reviews system

---

**Need help?** Check the main README.md for detailed documentation! 📚 