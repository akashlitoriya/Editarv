const nodemailer = require('nodemailer');

/**
 * Helper function to send emails
 * 
 * This utility provides a standard way to send emails throughout the application.
 * It creates a nodemailer transport, configures the email options, and handles errors.
 * 
 * @param {string} to - Recipient email address
 * @param {string} subject - Email subject
 * @param {string} htmlBody - HTML content of the email
 * @param {string} [from] - Sender email address (defaults to environment variable)
 * @returns {Promise<Object>} - Object containing success status, messageId and info from nodemailer
 * @throws {Error} - If email sending fails
 * 
 * @example
 * // Send a simple email
 * const result = await sendMail(
 *   'recipient@example.com',
 *   'Email Subject',
 *   '<p>Hello World!</p>'
 * );
 * 
 * @example
 * // Send email with custom sender
 * const result = await sendMail(
 *   'recipient@example.com',
 *   'Email Subject',
 *   '<p>Hello World!</p>',
 *   'custom-sender@example.com'
 * );
 */
const sendMail = async (to, subject, htmlBody, from = process.env.EMAIL_USER) => {
  try {
    // Create a transporter object
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Email options
    const mailOptions = {
      from,
      to,
      subject,
      html: htmlBody
    };

    // Send the email
    const info = await transporter.sendMail(mailOptions);
    
    return {
      success: true,
      messageId: info.messageId,
      info
    };
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error(`Failed to send email: ${error.message}`);
  }
};

module.exports = {
  sendMail
};
