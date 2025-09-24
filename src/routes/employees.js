const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");
const { authenticate } = require("../middleware/auth");

// Admin creates employee
router.post("/", authenticate, employeeController.createEmployee);

// Admin views all employees
router.get("/", authenticate, employeeController.getEmployees);

// Employee views their own profile
router.get("/profile", authenticate, employeeController.getProfile);

// Admin updates employee
router.put("/:id", authenticate, employeeController.updateEmployee);

// Admin deletes employee
router.delete("/:id", authenticate, employeeController.deleteEmployee);

module.exports = router;
