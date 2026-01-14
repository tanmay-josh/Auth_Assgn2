# JWT Authentication Server

A simple and secure JWT-based authentication system built with Express.js following MVC architecture.

## Features

- ✅ User registration with password hashing (bcrypt)
- ✅ User login with JWT token generation
- ✅ Protected routes with JWT middleware
- ✅ Token expiration handling
- ✅ Clean MVC folder structure
- ✅ RESTful API design

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JWT** - Token-based authentication
- **Bcrypt** - Password hashing

## Quick Start

### Installation

```bash
# Clone or create project
mkdir jwt-auth-server && cd jwt-auth-server

# Install dependencies
npm install express jsonwebtoken bcryptjs dotenv

# Install dev dependencies
npm install --save-dev nodemon
```

### Environment Setup

Create `.env` file:

```env
PORT=3000
JWT_SECRET=your-super-secret-key-change-this
JWT_EXPIRES_IN=1h
NODE_ENV=development
```

### Run Server

```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

Server will run on `http://localhost:3000`

## API Endpoints

### Authentication

| Method | Endpoint             | Description       | Auth Required |
| ------ | -------------------- | ----------------- | ------------- |
| POST   | `/api/auth/register` | Register new user | No            |
| POST   | `/api/auth/login`    | Login user        | No            |
| GET    | `/api/auth/verify`   | Verify token      | Yes           |

## Usage Examples

### 1. Register User

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john",
    "password": "password123",
    "email": "john@example.com"
  }'
```

**Response:**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "john",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### 2. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type:  application/json" \
  -d '{
    "username": "john",
    "password": "password123"
  }'
```

**Response:**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "john",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### 3. Access Protected Route

```bash
curl -X GET http://localhost:3000/api/auth/verify \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**

```json
{
  "success": true,
  "message": "Token is valid",
  "data": {
    "user": {
      "id": 1,
      "username": "tanmay",
      "role": "user",
      "iat": 1768370784,
      "exp": 1768374384
    }
  }
}
```

## Project Structure

```
jwt-auth-server/
├── src/
│   ├── config/
│   │   └── config.js              # Configuration settings
│   ├── controllers/
│   │   ├── authController.js      # Authentication logic
│   ├── middlewares/
│   │   └── authMiddleware.js      # JWT verification
│   ├── models/
│   ��   └── userModel.js           # User data model
│   ├── routes/
│   │   ├── authRoutes.js          # Auth endpoints
│   ├── utils/
│   │   └── jwtUtils.js            # JWT helper functions
│   └── app.js                     # Express app setup
├── server.js                       # Entry point
├── package.json
├── . env
└── README.md
```

## Security Features

- 🔒 Password hashing with bcrypt (10 salt rounds)
- 🔑 JWT token-based authentication
- ⏰ Token expiration (default: 1 hour)
- 🛡️ Protected routes with middleware
- ✅ Input validation

## Development Notes

- **In-memory storage**: Currently uses array for user storage. Replace with database (MongoDB, PostgreSQL) for production.
- **Secret key**: Change `JWT_SECRET` in `.env` to a strong, random value.
- **CORS**: Already configured for cross-origin requests.

## Testing with Postman

1. **Register** a user at `POST /api/auth/register`
2. **Login** at `POST /api/auth/login` and copy the token
3. Add token to **Authorization** header: `Bearer YOUR_TOKEN`
4. Access protected routes like `GET /api/auth/verify`
