# Editarv API Service

## Overview
This is the backend API service for Editarv, built with Express and MongoDB (using Mongoose ODM). It supports user authentication and provides API documentation via Swagger.

## Features
- User registration and login endpoints
- JWT-based authentication
- Request validation middleware
- API documentation with Swagger
- Code linting (ESLint) and formatting (Prettier)

## Getting Started

### Prerequisites
- Node.js (v18 or above)
- MongoDB (local or remote)

### Installation
1. Clone the repository and navigate to the `server` directory.
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file in the `server` directory with the following variables:
   ```env
   MONGO_URI=mongodb://localhost:27017/editarv
   PORT=5000
   JWT_SECRET=your_jwt_secret
   ```

### Running the Application
Start the server with:
```sh
npm start
```
Or for development with auto-reload:
```sh
npx nodemon index.js
```

### API Documentation
Swagger UI is available at:
```
http://localhost:5000/api-docs
```

### Main Endpoints
- `POST /api/v1/auth/signup` — Register a new user
- `POST /api/v1/auth/login` — Login and receive JWT token

## Code Quality
- Format code: `npx prettier --write .`
- Lint code: `npx eslint .`

## Directory Structure
- `config/` — Database configuration
- `controllers/` — Route controllers
- `middlewares/` — Custom middleware (auth, validation)
- `models/` — Mongoose models
- `routes/` — API route definitions

## Contributing
Feel free to open issues or submit pull requests for improvements or new features.

---
© 2025 Editarv API Service
