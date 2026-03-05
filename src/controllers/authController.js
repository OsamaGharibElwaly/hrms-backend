const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Employee } = require('../models');
const { validateRegisterInput, validateLoginInput } = require('../utils/validation');

const SALT_ROUNDS = 10;

/**
 * POST /api/auth/register
 * Register a new employee with name, email, password, and optional role.
 */
const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const { valid, errors } = validateRegisterInput(req.body);
    if (!valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    const trimmedEmail = email.trim().toLowerCase();
    const existingUser = await Employee.findOne({ where: { email: trimmedEmail } });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists with this email.',
      });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const userRole = role && ['admin', 'manager', 'employee'].includes(role) ? role : 'employee';

    const user = await Employee.create({
      name: name.trim(),
      email: trimmedEmail,
      password: hashedPassword,
      role: userRole,
    });

    const userData = user.toJSON();
    delete userData.password;

    return res.status(201).json({
      success: true,
      message: 'User registered successfully.',
      user: userData,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/login
 * Authenticate user and return JWT token.
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { valid, errors } = validateLoginInput(req.body);
    if (!valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    const trimmedEmail = email.trim().toLowerCase();
    const user = await Employee.findOne({ where: { email: trimmedEmail } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const payload = { id: user.id, email: user.email, role: user.role };
    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    const userData = user.toJSON();
    delete userData.password;

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        role: userData.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
};
