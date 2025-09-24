const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

/**
 * Authenticate user by JWT
 */
function authenticate(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Invalid token" });

    // decoded has { id, role }
    req.user = {
      id: decoded.id,
      role: decoded.role, // Admin / Employee
    };
    next();
  });
}

/**
 * Role-based access
 * Accepts a single role string or array of roles
 */
function requireRole(roles) {
  const allowedRoles = Array.isArray(roles) ? roles : [roles];
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: "Forbidden: requires role " + allowedRoles.join(" or "),
      });
    }
    next();
  };
}

module.exports = { authenticate, requireRole };
