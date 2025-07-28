const { sendMail } = require('../utils/mailSender');
const { contactConfirmationTemplate, contactNotificationTemplate } = require('../utils/emailTemplates');
require('dotenv').config();

/**
 * Handle contact form submission
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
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
