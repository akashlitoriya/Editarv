const nodemailer = require('nodemailer');
const { sendMail } = require('../../utils/mailSender');

// Mock nodemailer
jest.mock('nodemailer');

describe('Mail Sender Utility', () => {
  let mockSendMail;
  let mockTransporter;

  beforeEach(() => {
    // Setup environment variables
    process.env.EMAIL_USER = 'test@example.com';
    process.env.EMAIL_PASS = 'test-password';

    // Setup nodemailer mocks
    mockSendMail = jest.fn().mockResolvedValue({ 
      messageId: 'test-message-id' 
    });
    
    mockTransporter = {
      sendMail: mockSendMail
    };
    
    nodemailer.createTransport.mockReturnValue(mockTransporter);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should send an email successfully', async () => {
    const to = 'recipient@example.com';
    const subject = 'Test Subject';
    const htmlBody = '<p>Test email body</p>';
    
    const result = await sendMail(to, subject, htmlBody);
    
    expect(nodemailer.createTransport).toHaveBeenCalledWith({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    
    expect(mockSendMail).toHaveBeenCalledWith({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html: htmlBody
    });
    
    expect(result).toHaveProperty('success', true);
    expect(result).toHaveProperty('messageId', 'test-message-id');
  });

  test('should use custom from address when provided', async () => {
    const to = 'recipient@example.com';
    const subject = 'Test Subject';
    const htmlBody = '<p>Test email body</p>';
    const from = 'custom@example.com';
    
    await sendMail(to, subject, htmlBody, from);
    
    expect(mockSendMail).toHaveBeenCalledWith({
      from,
      to,
      subject,
      html: htmlBody
    });
  });

  test('should throw error when email sending fails', async () => {
    mockSendMail.mockRejectedValue(new Error('Failed to send email'));
    
    await expect(sendMail('test@example.com', 'Subject', 'Body'))
      .rejects
      .toThrow('Failed to send email: Failed to send email');
  });
});
