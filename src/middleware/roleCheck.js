/**
 * Role-based access control middleware.
 * Must be used after auth middleware (req.user must exist).
 */

const allowAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin role required.',
    });
  }
  next();
};

const allowManager = (req, res, next) => {
  if (req.user.role !== 'manager') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Manager role required.',
    });
  }
  next();
};

const allowEmployee = (req, res, next) => {
  if (req.user.role !== 'employee') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Employee role required.',
    });
  }
  next();
};

const allowAdminAndManager = (req, res, next) => {
  if (req.user.role !== 'admin' && req.user.role !== 'manager') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin or Manager role required.',
    });
  }
  next();
};

module.exports = {
  allowAdmin,
  allowManager,
  allowEmployee,
  allowAdminAndManager,
};
