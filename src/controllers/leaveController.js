const db = require("../config/db");

// Apply for leave (employee)
exports.applyLeave = async (req, res) => {
  try {
    const { type, start_date, end_date, reason } = req.body;

    if (!type || !start_date || !end_date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const [id] = await db("leaves").insert({
      employee_id: req.user.id,
      type,
      start_date,
      end_date,
      reason,
      status: "pending",
      created_at: new Date(),
    });

    res.status(201).json({ message: "Leave applied successfully", leaveId: id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get leave requests
exports.getLeaves = async (req, res) => {
  try {
    if (req.user.role_id === 1 || req.user.role_id === 2) {
      // Admin: get all leave requests
      const leaves = await db("leaves")
        .join("users", "leaves.employee_id", "users.id")
        .select("leaves.*", "users.name", "users.email");
      return res.json(leaves);
    } else {
      // Employee: only their own
      const leaves = await db("leaves").where("employee_id", req.user.id);
      return res.json(leaves);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Approve leave (admin only)
exports.approveLeave = async (req, res) => {
  try {
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { id } = req.params;

    await db("leaves").where("id", id).update({
      status: "approved",
      approver_id: req.user.id,
    });

    res.json({ message: "Leave approved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Reject leave (admin only)
exports.rejectLeave = async (req, res) => {
  try {
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { id } = req.params;

    await db("leaves").where("id", id).update({
      status: "rejected",
      approver_id: req.user.id,
    });

    res.json({ message: "Leave rejected" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
