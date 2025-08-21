# AI Trip Planner Backend

A Node.js backend API for managing tourist places and destinations. Built with Express.js, PostgreSQL, and Sequelize ORM.

## 🚀 Features

- **RESTful API** for managing places
- **PostgreSQL database** with Sequelize ORM
- **Input validation** and error handling
- **Sample data** included for testing
- **Environment-based configuration**
- **CORS enabled** for frontend integration

## 📋 Requirements

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository and navigate to backend:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   cp env.example .env
   
   # Edit .env with your database credentials
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=ai_trip_planner
   DB_USER=your_username
   DB_PASSWORD=your_password
   ```

4. **Create PostgreSQL database:**
   ```sql
   CREATE DATABASE ai_trip_planner;
   ```

## 🚀 Running the Application

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000` (or the port specified in your .env file).

## 📊 Database Schema

### Places Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key, auto-increment |
| city | STRING(100) | City name (required) |
| name | STRING(200) | Place name (required) |
| description | TEXT | Place description (required) |
| image_url | STRING(500) | Image URL (optional) |
| video_url | STRING(500) | Video URL (optional) |
| ticket_price | INTEGER | Ticket price in INR (required) |
| famous_for | STRING(300) | Why the place is famous (required) |
| createdAt | TIMESTAMP | Record creation time |
| updatedAt | TIMESTAMP | Record update time |

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

#### Places API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/places` | Get all places |
| GET | `/places/:id` | Get place by ID |
| POST | `/places` | Create new place |
| PUT | `/places/:id` | Update place |
| DELETE | `/places/:id` | Delete place |
| GET | `/places/city/:city` | Get places by city |

#### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health status |

## 📝 API Usage Examples

### Get All Places
```bash
curl http://localhost:5000/api/places
```

### Get Place by ID
```bash
curl http://localhost:5000/api/places/1
```

### Create New Place
```bash
curl -X POST http://localhost:5000/api/places \
  -H "Content-Type: application/json" \
  -d '{
    "city": "Agra",
    "name": "Taj Mahal",
    "description": "The Taj Mahal is an ivory-white marble mausoleum on the south bank of the Yamuna river in the Indian city of Agra.",
    "image_url": "https://example.com/taj-mahal.jpg",
    "video_url": "https://example.com/taj-mahal-video.mp4",
    "ticket_price": 1000,
    "famous_for": "One of the Seven Wonders of the World"
  }'
```

### Update Place
```bash
curl -X PUT http://localhost:5000/api/places/1 \
  -H "Content-Type: application/json" \
  -d '{
    "ticket_price": 1200
  }'
```

### Delete Place
```bash
curl -X DELETE http://localhost:5000/api/places/1
```

### Get Places by City
```bash
curl http://localhost:5000/api/places/city/Delhi
```

## 🗂️ Project Structure

```
backend/
├── config/
│   ├── database.js          # Database configuration
│   └── initDatabase.js      # Database initialization
├── controllers/
│   └── placeController.js   # Place CRUD operations
├── models/
│   └── Place.js            # Place data model
├── routes/
│   └── places.js           # Place API routes
├── index.js                # Main server file
├── package.json            # Dependencies
├── env.example             # Environment variables template
└── README.md               # This file
```

## 🔧 Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 5000 | Server port |
| NODE_ENV | development | Environment mode |
| DB_HOST | localhost | Database host |
| DB_PORT | 5432 | Database port |
| DB_NAME | ai_trip_planner | Database name |
| DB_USER | postgres | Database username |
| DB_PASSWORD | password | Database password |

### Database Connection

The application uses Sequelize ORM with the following features:
- Connection pooling
- Automatic table creation
- Data validation
- Error handling

## 🧪 Testing

The API includes sample data for testing:
- Lotus Temple (Delhi)
- Red Fort (Delhi)
- Gateway of India (Mumbai)

## 🚨 Error Handling

The API includes comprehensive error handling:
- Validation errors (400)
- Not found errors (404)
- Server errors (500)
- Detailed error messages in development mode

## 🔒 Security Features

- Input validation and sanitization
- SQL injection prevention (Sequelize ORM)
- CORS configuration
- Environment variable protection

## 📈 Performance

- Database connection pooling
- Optimized database queries
- Efficient error handling
- Minimal memory footprint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Check the API documentation
- Review error logs
- Ensure database connection
- Verify environment variables

---

**Happy Coding! 🎉** 