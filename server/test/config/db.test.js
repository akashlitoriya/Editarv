const mongoose = require('mongoose');
const connectDB = require('../../config/db');

describe('Database Connection', () => {
  beforeAll(async () => {
    process.env.MONGO_URI = 'mongodb://localhost:27017/editarv_test';
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  it('should connect to MongoDB successfully', async () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    await connectDB();
    expect(mongoose.connection.readyState).toBe(1); // 1 = connected
    expect(spy).toHaveBeenCalledWith('MongoDB connected successfully');
    spy.mockRestore();
  });

  it('should throw error for invalid URI', async () => {
    process.env.MONGO_URI = 'mongodb://invalidhost:27017/editarv_test';
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const exitSpy = jest.spyOn(process, 'exit').mockImplementation(() => {});
    await connectDB();
    expect(spy).toHaveBeenCalled();
    expect(exitSpy).toHaveBeenCalledWith(1);
    spy.mockRestore();
    exitSpy.mockRestore();
  });
});
