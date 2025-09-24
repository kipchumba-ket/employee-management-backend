const express = require("express");
const router = express.Router();
const attendanceController = require("../controllers/attendanceController");
const { authenticate } = require("../middleware/auth");

// Mark attendance (logged-in employee)
router.post("/", authenticate, attendanceController.markAttendance);

// Get attendance (admin = all, employee = own)
router.get("/", authenticate, attendanceController.getAttendance);

module.exports = router;
