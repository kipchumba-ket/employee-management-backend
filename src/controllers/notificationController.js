const db = require("../config/db");

// Create a notification (admin only)
exports.createNotification = async (req, res) => {
  try {
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Only admins can create notifications" });
    }

    const { user_id, type, data } = req.body;

    if (!user_id || !type || !data) {
      return res.status(400).json({ message: "user_id, type and data are required" });
    }

    const [id] = await db("notifications").insert({
      user_id,
      type,
      data: JSON.stringify(data),
      created_at: new Date(),
    });

    res.status(201).json({ message: "Notification created", notificationId: id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get notifications (employee = own, admin = all)
exports.getNotifications = async (req, res) => {
  try {
    if (req.user.role_id === 1 || req.user.role_id === 2) {
      // Admin: view all
      const notifications = await db("notifications")
        .join("users", "notifications.user_id", "users.id")
        .select("notifications.*", "users.name", "users.email");
      return res.json(notifications);
    } else {
      // Employee: view own
      const notifications = await db("notifications")
        .where("user_id", req.user.id)
        .select("*");
      return res.json(notifications);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Mark notification as read
exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    // Only owner or admin can mark as read
    const notification = await db("notifications").where("id", id).first();
    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    if (req.user.role_id !== 1 && req.user.role_id !== 2 && notification.user_id !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await db("notifications").where("id", id).update({
      read_at: new Date(),
    });

    res.json({ message: "Notification marked as read" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
