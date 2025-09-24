const db = require("../config/db");

// Create payroll run (admin only)
exports.createPayrollRun = async (req, res) => {
  try {
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Only admins can create payroll runs" });
    }

    const { period_start, period_end } = req.body;
    if (!period_start || !period_end) {
      return res.status(400).json({ message: "period_start and period_end are required" });
    }

    const [id] = await db("payroll_runs").insert({
      period_start,
      period_end,
      status: "draft",
      created_at: new Date(),
    });

    res.status(201).json({ message: "Payroll run created", payrollRunId: id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Generate payslips (admin only)
exports.generatePayslips = async (req, res) => {
  try {
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Only admins can generate payslips" });
    }

    const { id } = req.params;

    // Get employees (here, salary is hardcoded for demo)
    const employees = await db("employees").select("id");

    for (let emp of employees) {
      const gross_pay = 1000; // replace with real calculation later
      const deductions = { tax: gross_pay * 0.1 };
      const net_pay = gross_pay - deductions.tax;

      await db("payslips").insert({
        payroll_run_id: id,
        employee_id: emp.id,
        gross_pay,
        deductions: JSON.stringify(deductions),
        net_pay,
      });
    }

    await db("payroll_runs").where("id", id).update({ status: "completed" });

    res.json({ message: "Payslips generated for payroll run " + id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get payroll runs (admin only)
exports.getPayrollRuns = async (req, res) => {
  try {
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const runs = await db("payroll_runs").select("*");
    res.json(runs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get payslips (admin = all, employee = own)
exports.getPayslips = async (req, res) => {
  try {
    if (req.user.role_id === 1 || req.user.role_id === 2) {
      // Admin: all payslips
      const payslips = await db("payslips")
        .join("employees", "payslips.employee_id", "employees.id")
        .select("payslips.*", "employees.first_name", "employees.last_name");
      return res.json(payslips);
    } else {
      // Employee: only their own
      const payslips = await db("payslips").where("employee_id", req.user.id);
      return res.json(payslips);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
