const db = require("../config/db");

// Mark attendance (employee marks themselves)
exports.markAttendance = async (req, res) => {
  try {
    const { status } = req.body; // "Present" | "Absent" | "Leave"

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    // Insert attendance
    const [id] = await db("attendance").insert({
      user_id: req.user.id,
      status,
      date: new Date().toISOString().split("T")[0],
    });

    res.status(201).json({ message: "Attendance marked", attendanceId: id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get attendance records
exports.getAttendance = async (req, res) => {
  try {
    if (req.user.role_id === 1 || req.user.role_id === 2) {
      // Admins: view all
      const records = await db("attendance")
        .join("users", "attendance.user_id", "users.id")
        .select("attendance.*", "users.name", "users.email");
      return res.json(records);
    } else {
      // Normal users: view their own
      const records = await db("attendance")
        .where("user_id", req.user.id)
        .select("*");
      return res.json(records);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
