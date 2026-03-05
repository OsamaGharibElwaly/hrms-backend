/**
 * Input validation helpers for auth and other endpoints.
 */

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateRegisterInput = (body) => {
  const { name, email, password, role } = body;
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Name is required.');
  }
  if (!email || typeof email !== 'string' || email.trim().length === 0) {
    errors.push('Email is required.');
  } else if (!validateEmail(email.trim())) {
    errors.push('Valid email is required.');
  }
  if (!password || typeof password !== 'string') {
    errors.push('Password is required.');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters.');
  }
  if (role && !['admin', 'manager', 'employee'].includes(role)) {
    errors.push('Role must be one of: admin, manager, employee.');
  }

  return { valid: errors.length === 0, errors };
};

const validateLoginInput = (body) => {
  const { email, password } = body;
  const errors = [];

  if (!email || typeof email !== 'string' || email.trim().length === 0) {
    errors.push('Email is required.');
  } else if (!validateEmail(email.trim())) {
    errors.push('Valid email is required.');
  }
  if (!password || typeof password !== 'string') {
    errors.push('Password is required.');
  }

  return { valid: errors.length === 0, errors };
};

module.exports = {
  validateEmail,
  validateRegisterInput,
  validateLoginInput,
};
