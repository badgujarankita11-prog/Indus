# Member Management Backend

A Node.js/Express backend for member management system with JWT authentication.

## Features

- User Registration & Login with JWT
- Password hashing with bcrypt
- Member CRUD operations
- Protected routes with authentication middleware
- MongoDB integration with Mongoose

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)

### Members
- `POST /api/members` - Create member (protected)
- `GET /api/members` - Get all members for logged-in user (protected)
- `GET /api/members/:id` - Get single member (protected)
- `PUT /api/members/:id` - Update member (protected)
- `DELETE /api/members/:id` - Delete member (protected)

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running

### Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
copy .env.example .env
```

4. Update `.env` file with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/member-management
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
```

### Running the Server

Development mode (with nodemon):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## Postman Examples

### Register User
```
POST http://localhost:5000/api/users/register
Content-Type: application/json

{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "123456"
}
```

### Login User
```
POST http://localhost:5000/api/users/login
Content-Type: application/json

{
    "email": "john@example.com",
    "password": "123456"
}
```

### Create Member (Authorization: Bearer <token>)
```
POST http://localhost:5000/api/members
Content-Type: application/json
Authorization: Bearer <your-jwt-token>

{
    "name": "Jane Smith",
    "companyName": "Tech Corp",
    "mobile": "1234567890",
    "city": "New York",
    "membershipType": "Premium"
}
```

### Get Members (Authorization: Bearer <token>)
```
GET http://localhost:5000/api/members
Authorization: Bearer <your-jwt-token>
```

## Project Structure

```
backend/
├── config/
│   └── database.js       # MongoDB connection
├── controllers/
│   ├── userController.js # User logic
│   └── memberController.js # Member logic
├── middleware/
│   └── auth.js          # JWT authentication middleware
├── models/
│   ├── User.js          # User model
│   └── Member.js        # Member model
├── routes/
│   ├── userRoutes.js    # User routes
│   └── memberRoutes.js  # Member routes
├── .env.example         # Environment variables template
├── package.json         # Dependencies
├── server.js           # Main server file
└── README.md           # This file
```
