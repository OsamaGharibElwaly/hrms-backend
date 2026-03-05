const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);

// Help when user sends GET by mistake (Postman: set Method to POST)
router.get('/register', (req, res) => {
  res.status(405).json({ success: false, message: 'Method not allowed. Use POST with JSON body: { name, email, password, role? }.' });
});
router.get('/login', (req, res) => {
  res.status(405).json({ success: false, message: 'Method not allowed. Use POST with JSON body: { email, password }.' });
});

module.exports = router;
