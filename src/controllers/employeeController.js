const db = require("../config/db");

// Admin creates a new employee
exports.createEmployee = async (req, res) => {
  try {
    const { name, email, password, role_id } = req.body;

    // Only admins can create employees
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Only admins can create employees" });
    }

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    const existing = await db("users").where({ email }).first();
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const bcrypt = require("bcryptjs");
    const hashedPassword = await bcrypt.hash(password, 10);

    const [id] = await db("users").insert({
      name,
      email,
      password: hashedPassword,
      role_id: role_id || 3, // default = normal employee
    });

    res.status(201).json({ message: "Employee created", userId: id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all employees (Admin only)
exports.getEmployees = async (req, res) => {
  try {
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Only admins can view employees" });
    }

    const employees = await db("users").select("id", "name", "email", "role_id");
    res.json(employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get logged-in employee profile
exports.getProfile = async (req, res) => {
  try {
    const user = await db("users")
      .where({ id: req.user.id })
      .select("id", "name", "email", "role_id")
      .first();

    if (!user) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update employee (Admin only)
exports.updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role_id } = req.body;

    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Only admins can update employees" });
    }

    const updated = await db("users").where({ id }).update({ name, email, role_id });

    if (!updated) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete employee (Admin only)
exports.deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({ message: "Only admins can delete employees" });
    }

    const deleted = await db("users").where({ id }).del();

    if (!deleted) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
