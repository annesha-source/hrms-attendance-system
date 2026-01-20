const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const employeeRoutes = require("./routes/employee");
const attendanceRoutes = require("./routes/attendance");

const app = express();   // ✅ app must be created FIRST

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/hrms")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// ✅ Serve frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ✅ API routes
app.use("/employee", employeeRoutes);
app.use("/attendance", attendanceRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
