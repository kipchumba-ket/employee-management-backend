const db = require("../config/db"); // knex sqlite instance
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

/**
 * REGISTER
 */
exports.register = async (req, res) => {
  try {
    const { email, password, name, role_id } = req.body;

    // Validate role_id
    if (![1, 2].includes(role_id)) {
      return res.status(400).json({ message: "Invalid role_id" });
    }

    const existingUser = await db("users").where({ email }).first();
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const [id] = await db("users").insert({
      email,
      name,
      role: role_id === 1 ? "Admin" : "Employee",
      role_id,
      password_hash: hashedPassword,
      is_active: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    res.status(201).json({ id, email, name, role_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * LOGIN
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await db("users").where({ email }).first();
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    // Include name and role_id in token
    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        role_id: user.role_id,
      },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        role_id: user.role_id,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
