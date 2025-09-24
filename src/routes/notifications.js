const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");
const { authenticate } = require("../middleware/auth");

// Create notification (admin only)
router.post("/", authenticate, notificationController.createNotification);

// Get notifications
router.get("/", authenticate, notificationController.getNotifications);

// Mark as read
router.put("/:id/read", authenticate, notificationController.markAsRead);

module.exports = router;
