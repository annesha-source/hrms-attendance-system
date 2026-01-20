const express = require("express");
const Attendance = require("../models/Attendance");

const router = express.Router();

// Punch In
router.post("/punch-in", async (req, res) => {
  const attendance = new Attendance({
    employeeId: req.body.employeeId,
    date: new Date().toISOString().slice(0, 10),
    punchIn: new Date().toLocaleTimeString(),
    location: req.body.location,
    status: "Working",
  });

  await attendance.save();
  res.send({ message: "Punch In Successful", attendance });
});

// Punch Out
router.post("/punch-out", async (req, res) => {
  const record = await Attendance.findOne({
    employeeId: req.body.employeeId,
    date: new Date().toISOString().slice(0, 10),
  });

  record.punchOut = new Date().toLocaleTimeString();
  record.status = "Present";
  await record.save();

  res.send({ message: "Punch Out Successful", record });
});

// View Attendance
router.get("/all", async (req, res) => {
  const data = await Attendance.find();
  res.send(data);
});

module.exports = router;
