require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { swaggerUi, specs } = require('./swagger');
const routes = require('./routes');
const { connectCloudinary } = require('./config/cloudinary');
const cookieParser = require('cookie-parser');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Connect to MongoDB
connectDB();
connectCloudinary();

// Swagger UI route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
app.use(routes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});