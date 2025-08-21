# 🔐 Authentication System - AI Trip Planner

## Overview
This document describes the complete authentication system implemented for the AI Trip Planner project, including user registration, login, JWT token management, and protected routes.

## 🏗️ Architecture

### Backend Structure
```
backend/
├── models/
│   ├── User.js          # User model with password hashing
│   └── TripPlan.js      # Trip plan model with user relationships
├── controllers/
│   ├── authController.js # Authentication logic
│   └── tripPlanController.js # Trip plan management
├── middleware/
│   └── auth.js          # JWT authentication middleware
├── routes/
│   ├── auth.js          # Authentication routes
│   └── tripPlans.js     # Protected trip plan routes
└── config/
    └── database.js      # Database configuration
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_users_email ON users(email);
```

### Trip Plans Table
```sql
CREATE TABLE trip_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  description TEXT,
  start_date DATE,
  end_date DATE,
  budget INTEGER DEFAULT 0,
  status VARCHAR(20) DEFAULT 'planning',
  places JSONB DEFAULT '[]',
  notes TEXT,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_trip_plans_user_id ON trip_plans(user_id);
CREATE INDEX idx_trip_plans_status ON trip_plans(status);
CREATE INDEX idx_trip_plans_start_date ON trip_plans(start_date);
```

## 🔑 Authentication Flow

### 1. User Registration
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "uuid-here",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt-token-here"
}
```

### 2. User Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": "uuid-here",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt-token-here"
}
```

### 3. Protected Route Access
```
GET /api/trip-plans
Authorization: Bearer <jwt-token>
```

## 🛡️ Security Features

### Password Hashing
- Uses bcryptjs with salt rounds of 10
- Automatic hashing on user creation and password updates
- Secure password comparison method

### JWT Token Management
- 7-day expiration by default
- Contains user ID and email
- Stored in localStorage on frontend
- Automatic token validation on protected routes

### Route Protection
- Authentication middleware for protected routes
- Optional authentication for public routes with user context
- Automatic user object injection into request

## 🔒 Protected Routes

### Authentication Required
- `POST /api/trip-plans` - Create new trip plan
- `GET /api/trip-plans` - Get user's trip plans
- `GET /api/trip-plans/:id` - Get specific trip plan
- `PUT /api/trip-plans/:id` - Update trip plan
- `DELETE /api/trip-plans/:id` - Delete trip plan
- `GET /api/trip-plans/stats` - Get trip plan statistics
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Public Routes
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/places` - Get all places
- `GET /api/places/:id` - Get specific place

## 🚀 Frontend Integration

### Authentication Context
- Global state management for user authentication
- Automatic token validation on app load
- Login/logout functionality
- Protected route redirects

### Protected Pages
- `/ai-planner` - Create trip plans (requires login)
- `/my-plans` - View saved trip plans (requires login)

### Public Pages
- `/` - Home page
- `/places` - Browse places
- `/places/:id` - Place details
- `/add-place` - Add new place
- `/login` - Login form
- `/register` - Registration form

## 📱 User Experience Features

### Automatic Redirects
- Unauthenticated users redirected to login
- Post-login redirect to originally requested page
- Seamless navigation flow

### Toast Notifications
- Success/error messages for all operations
- User-friendly feedback system
- Consistent notification styling

### Responsive Design
- Mobile-first approach
- Adaptive navigation based on authentication status
- Touch-friendly interface

## 🧪 Testing

### Backend Testing
```bash
# Test authentication endpoints
npm run test:auth

# Test trip plan endpoints
npm run test:trip-plans

# Test all endpoints
npm run test
```

### Frontend Testing
```bash
# Run component tests
npm run test

# Run E2E tests
npm run test:e2e
```

## 🔧 Configuration

### Environment Variables
```env
# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ai_trip_planner
DB_USER=your_username
DB_PASSWORD=your_password

# Server Configuration
PORT=5000
NODE_ENV=development
```

### JWT Secret
- **IMPORTANT**: Change the default JWT secret in production
- Use a strong, random string
- Store securely in environment variables
- Never commit to version control

## 🚨 Security Best Practices

### Implemented
- Password hashing with bcrypt
- JWT token expiration
- Protected route middleware
- Input validation and sanitization
- SQL injection prevention (Sequelize ORM)

### Recommended for Production
- HTTPS enforcement
- Rate limiting
- CORS configuration
- Request size limits
- Logging and monitoring
- Regular security audits

## 📊 API Endpoints Summary

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | User registration | No |
| POST | `/api/auth/login` | User login | No |
| GET | `/api/auth/profile` | Get user profile | Yes |
| PUT | `/api/auth/profile` | Update user profile | Yes |
| POST | `/api/trip-plans` | Create trip plan | Yes |
| GET | `/api/trip-plans` | Get user's trip plans | Yes |
| GET | `/api/trip-plans/:id` | Get specific trip plan | Yes |
| PUT | `/api/trip-plans/:id` | Update trip plan | Yes |
| DELETE | `/api/trip-plans/:id` | Delete trip plan | Yes |
| GET | `/api/trip-plans/stats` | Get trip plan statistics | Yes |

## 🔄 State Management

### Authentication State
```javascript
{
  user: {
    id: "uuid",
    name: "John Doe",
    email: "john@example.com",
    createdAt: "2024-01-01T00:00:00.000Z"
  },
  token: "jwt-token-string",
  isAuthenticated: true,
  loading: false
}
```

### Trip Plan State
```javascript
{
  tripPlans: [...],
  selectedStatus: "all",
  loading: false,
  error: null
}
```

## 🎯 Future Enhancements

### Planned Features
- Password reset functionality
- Email verification
- Social login (Google, Facebook)
- Two-factor authentication
- User roles and permissions
- Trip plan sharing
- Collaborative planning

### Performance Optimizations
- Redis caching for user sessions
- Database query optimization
- Image optimization for place photos
- Lazy loading for trip plans
- Pagination improvements

## 📝 Development Notes

### Database Migrations
- Use Sequelize sync for development
- Implement proper migrations for production
- Backup strategy for user data

### Error Handling
- Consistent error response format
- Proper HTTP status codes
- User-friendly error messages
- Logging for debugging

### Testing Strategy
- Unit tests for controllers
- Integration tests for routes
- E2E tests for user flows
- Security testing for authentication

---

**Note**: This authentication system provides a solid foundation for user management and can be extended with additional security features as needed for production deployment. 