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
  origin: [process.env.FE_BASE_URL, process.env.FE_ADMIN_BASE_URL],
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
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});