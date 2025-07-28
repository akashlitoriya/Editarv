const nodemailer = require('nodemailer');

/**
 * Helper function to send emails
 * @param {string} to - Recipient email address
 * @param {string} subject - Email subject
 * @param {string} htmlBody - HTML content of the email
 * @param {string} [from] - Sender email address (defaults to environment variable)
 * @returns {Promise<Object>} - Result from nodemailer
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
