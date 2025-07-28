const express = require('express');
const router = express.Router();
const { handleContact } = require('../controllers/contactController');
const validateRequest = require('../middlewares/validateRequest');

// Contact route
router.post('/contact', validateRequest, handleContact);

module.exports = router;
