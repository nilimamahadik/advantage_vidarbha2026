# Advantage Vidarbha Backend Server

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file with your configuration (see `.env` file for required variables)

3. Start MongoDB (make sure MongoDB is running on your system)

4. Run the server:

```bash
# Development mode
npm run dev

# Production mode
npm start
```

5. Optional - Seed initial data:

```bash
npm run seed
```

## API Documentation

Base URL: `http://localhost:5000/api`

### Authentication Endpoints

- POST `/admin/login` - Admin login
- POST `/admin/signup` - User registration
- POST `/admin/checkemailid` - Check if email exists
- POST `/admin/resetpassword` - Reset password
- POST `/admin/changepassword` - Change password (requires auth)

### Protected Routes

All routes except auth routes require Bearer token in Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Project Structure

```
server/
├── config/          # Database and other configurations
├── controllers/     # Request handlers
├── middleware/      # Custom middleware (auth, error handling)
├── models/          # Mongoose models
├── routes/          # API routes
├── utils/           # Helper functions
├── uploads/         # File uploads directory
├── .env            # Environment variables
├── server.js       # Entry point
└── package.json    # Dependencies
```
