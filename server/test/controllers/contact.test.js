const request = require('supertest');
const express = require('express');
const contactRouter = require('../../routes/contact');

// Mock dependencies
jest.mock('../../utils/mailSender');
const mailSender = require('../../utils/mailSender');

// Mock email templates
jest.mock('../../utils/emailTemplates', () => ({
  contactConfirmationTemplate: jest.fn().mockReturnValue('<div>User template</div>'),
  contactNotificationTemplate: jest.fn().mockReturnValue('<div>Admin template</div>')
}));

// Mock environment variables
process.env.EMAIL_USER = 'test@example.com';
process.env.EMAIL_PASS = 'testpass';
process.env.ADMIN_EMAIL = 'admin@example.com';

// Mock sendMail function
mailSender.sendMail = jest.fn().mockResolvedValue({ 
  success: true, 
  messageId: 'test-id' 
});

// Setup express app for testing
const app = express();
app.use(express.json());
app.use('/api/v1', contactRouter);

describe('Contact API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should send emails when valid email is provided', async () => {
    const response = await request(app)
      .post('/api/v1/contact')
      .send({ email: 'user@example.com' });

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(mailSender.sendMail).toHaveBeenCalledTimes(2);
  });

  test('should return 400 if email is not provided', async () => {
    const response = await request(app)
      .post('/api/v1/contact')
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });
});
