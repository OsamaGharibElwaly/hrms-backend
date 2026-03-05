const sequelize = require('../config/database');
const Employee = require('./Employee');
const Attendance = require('./Attendance');
const Leave = require('./Leave');

// Define associations (avoids circular dependency when required in model files)
Attendance.belongsTo(Employee, { foreignKey: 'employee_id' });
Employee.hasMany(Attendance, { foreignKey: 'employee_id' });
Leave.belongsTo(Employee, { foreignKey: 'employee_id' });
Employee.hasMany(Leave, { foreignKey: 'employee_id' });

module.exports = {
  sequelize,
  Employee,
  Attendance,
  Leave,
};
