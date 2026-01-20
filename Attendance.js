const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  employeeId: String,
  date: String,
  punchIn: String,
  punchOut: String,
  location: String,
  status: String,
});

module.exports = mongoose.model("Attendance", AttendanceSchema);
