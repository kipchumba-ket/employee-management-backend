const express = require("express");
const router = express.Router();
const leaveController = require("../controllers/leaveController");
const { authenticate } = require("../middleware/auth");

// Apply for leave
router.post("/", authenticate, leaveController.applyLeave);

// Get leaves (admin = all, employee = own)
router.get("/", authenticate, leaveController.getLeaves);

// Approve leave (admin only)
router.put("/:id/approve", authenticate, leaveController.approveLeave);

// Reject leave (admin only)
router.put("/:id/reject", authenticate, leaveController.rejectLeave);

module.exports = router;
