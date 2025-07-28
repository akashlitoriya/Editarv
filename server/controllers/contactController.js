const { sendMail } = require('../utils/mailSender');
const { contactConfirmationTemplate, contactNotificationTemplate } = require('../utils/emailTemplates');
require('dotenv').config();

/**
 * Handle contact form submission
 * 
 * This controller handles POST requests to the /api/v1/contact endpoint.
 * It validates that an email is provided, then sends two emails:
 * 1. A confirmation email to the user who submitted the contact form
 * 2. A notification email to the admin with the user's email
 * 
 * @param {Object} req - Express request object
 * @param {Object} req.body - Request body
 * @param {string} req.body.email - Email address from contact form
 * @param {Object} res - Express response object
 * 
 * @returns {Object} JSON response indicating success or failure
 * 
 * @throws {Error} - If email sending fails
 */
const handleContact = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    // Generate email content using templates
    const userEmailBody = contactConfirmationTemplate();
    const adminEmailBody = contactNotificationTemplate({ email });

    // Send email to user
    await sendMail(email, 'Thank you for contacting us', userEmailBody);
    
    // Send email to admin
    await sendMail(process.env.ADMIN_EMAIL, 'New Contact Request', adminEmailBody);

    res.status(200).json({
      success: true,
      message: 'Contact emails sent successfully'
    });
  } catch (error) {
    console.error('Error in handleContact:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process contact request',
      error: error.message
    });
  }
};

module.exports = {
  handleContact
};
