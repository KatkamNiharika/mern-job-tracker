const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Protects a route: requires "Authorization: Bearer <token>" for an existing user
const protect = async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Not authorized, no token provided" });
  }

  try {
    const decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);

    // Reject tokens that belong to a deleted user
    const exists = await User.exists({ _id: decoded.id });
    if (!exists) {
      return res
        .status(401)
        .json({ message: "Not authorized, user no longer exists" });
    }

    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Not authorized, token is invalid or expired" });
  }
};

module.exports = { protect };
