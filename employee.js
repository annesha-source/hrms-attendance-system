const express = require("express");
const Employee = require("../models/Employee");

const router = express.Router();

router.post("/add", async (req, res) => {
  const employee = new Employee(req.body);
  await employee.save();
  res.json({ message: "Employee added", employee });
});

module.exports = router;
