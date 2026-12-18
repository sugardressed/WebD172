const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  department: { type: String, required: true, trim: true },
  position: { type: String, required: true, trim: true },
  salary: { type: Number, required: true, min: 0 },
  hireDate: { type: Date, required: true },
  disabled: { type: Boolean, default: false },
});

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
