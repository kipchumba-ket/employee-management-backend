const express = require("express");
const router = express.Router();
const payrollController = require("../controllers/payrollController");
const { authenticate } = require("../middleware/auth");

// Create payroll run
router.post("/runs", authenticate, payrollController.createPayrollRun);

// Generate payslips
router.post("/runs/:id/generate", authenticate, payrollController.generatePayslips);

// Get payroll runs
router.get("/runs", authenticate, payrollController.getPayrollRuns);

// Get payslips
router.get("/payslips", authenticate, payrollController.getPayslips);

module.exports = router;
