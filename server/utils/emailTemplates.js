/**
 * Email templates for different types of emails
 * @module utils/emailTemplates
 */

/**
 * Generate user contact confirmation email template
 * @param {Object} options - Template options
 * @returns {string} - HTML email content
 */
const contactConfirmationTemplate = () => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 5px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #333;">Thank you for contacting Editarv</h2>
      </div>
      <div style="padding: 20px; background-color: #f9f9f9; border-radius: 5px;">
        <p>We have received your contact request.</p>
        <p>Our team will get back to you as soon as possible.</p>
        <p style="margin-top: 20px;">Best regards,</p>
        <p><strong>The Editarv Team</strong></p>
      </div>
      <div style="text-align: center; margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee; color: #777; font-size: 12px;">
        <p>This is an automated email. Please do not reply directly to this message.</p>
      </div>
    </div>
  `;
};

/**
 * Generate admin notification email template for contact requests
 * @param {Object} options - Template options
 * @param {string} options.email - User's email address
 * @returns {string} - HTML email content
 */
const contactNotificationTemplate = ({ email }) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 5px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #333;">New Contact Request</h2>
      </div>
      <div style="padding: 20px; background-color: #f9f9f9; border-radius: 5px;">
        <p>A new user has requested to be contacted.</p>
        <p><strong>Email:</strong> ${email}</p>
        <p style="margin-top: 20px;">Please reach out to them as soon as possible.</p>
      </div>
      <div style="text-align: center; margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee; color: #777; font-size: 12px;">
        <p>This is an automated notification.</p>
      </div>
    </div>
  `;
};

module.exports = {
  contactConfirmationTemplate,
  contactNotificationTemplate
};
