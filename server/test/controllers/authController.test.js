const request = require('supertest');
const express = require('express');
const routes = require('../../routes');
const connectDB = require('../../config/db');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(routes);

describe('Auth Endpoints', () => {
  beforeAll(async () => {
    process.env.MONGO_URI = 'mongodb://localhost:27017/editarv_test';
    await connectDB();
  });

  afterAll(async () => {
    await require('mongoose').disconnect();
  });

  it('should return 400 for missing signup fields', async () => {
    const res = await request(app)
      .post('/api/v1/auth/signup')
      .send({});
    expect(res.statusCode).toBe(400);
  });

  it('should return 400 for missing login fields', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({});
    expect(res.statusCode).toBe(400);
  });
});
