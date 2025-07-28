const express = require('express');
const router = express.Router();
const { handleContact } = require('../controllers/contactController');
const validateRequest = require('../middlewares/validateRequest');

/**
 * @swagger
 * tags:
 *   - name: Contact
 *     description: Contact form operations
 */

/**
 * @swagger
 * /api/v1/contact:
 *   post:
 *     summary: Submit a contact form
 *     description: Send an email to both the user and admin with contact information
 *     tags: [Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email address of the user requesting contact
 *     responses:
 *       200:
 *         description: Contact emails sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Contact emails sent successfully
 *       400:
 *         description: Email is required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Email is required
 *       500:
 *         description: Failed to process contact request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Failed to process contact request
 *                 error:
 *                   type: string
 *                   example: Error message
 */
router.post('/contact', validateRequest, handleContact);

module.exports = router;
