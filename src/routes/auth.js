const express = require("express");
const router = express.Router();
const { authenticate, requireRole } = require("../middleware/auth");
const authController = require("../controllers/authController");

// Auth
router.post("/register", authController.register);
router.post("/login", authController.login);

// Admin-only (role_id = 1)
router.get("/admin/dashboard", authenticate, requireRole(1), (req, res) => {
  res.json({ message: `Welcome ${req.user.name} (Admin)` });
});

// Employee-only (role_id = 2)
router.get("/employee/dashboard", authenticate, requireRole(2), (req, res) => {
  res.json({ message: `Welcome ${req.user.name} (Employee)` });
});

// Either Admin or Employee
router.get(
  "/common/dashboard",
  authenticate,
  requireRole([1, 2]),
  (req, res) => {
    res.json({ message: `Welcome ${req.user.name}` });
  }
);

module.exports = router;
