const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const {
  allowAdmin,
  allowManager,
  allowEmployee,
  allowAdminAndManager,
} = require('../middleware/roleCheck');

// All test routes require authentication
router.use(authenticate);

router.get('/admin-only', allowAdmin, (req, res) => {
  res.json({
    success: true,
    message: 'Admin access granted.',
    user: { id: req.user.id, email: req.user.email, role: req.user.role },
  });
});

router.get('/manager-only', allowManager, (req, res) => {
  res.json({
    success: true,
    message: 'Manager access granted.',
    user: { id: req.user.id, email: req.user.email, role: req.user.role },
  });
});

router.get('/employee-only', allowEmployee, (req, res) => {
  res.json({
    success: true,
    message: 'Employee access granted.',
    user: { id: req.user.id, email: req.user.email, role: req.user.role },
  });
});

router.get('/admin-manager', allowAdminAndManager, (req, res) => {
  res.json({
    success: true,
    message: 'Admin or Manager access granted.',
    user: { id: req.user.id, email: req.user.email, role: req.user.role },
  });
});

module.exports = router;
