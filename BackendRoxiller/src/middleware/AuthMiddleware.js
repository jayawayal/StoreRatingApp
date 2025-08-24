const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {
  
  const authHeader = req.headers['authorization'];
  console.log("🔍 Incoming auth header:", authHeader);
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token missing or malformed" });
  }

  const token = authHeader.split(" ")[1]; // Expected format: "Bearer <token>"

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      console.error("JWT Verification Failed:", err.message);
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    console.log("✅ Decoded JWT payload:", user);
    req.user = user; // Attach user data to request
    next(); // Go to next middleware or route
  });
};


// middleware/auth.js
exports.allowRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied: insufficient permissions" });
    }
    next();
  };
};
