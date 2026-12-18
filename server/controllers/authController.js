const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

// POST /api/auth/register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });

  res.status(201).json({
    message: "User registered successfully",
    token: signToken(user._id),
    user: publicUser(user),
  });
};

// POST /api/auth/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  const valid = user && (await bcrypt.compare(password, user.password));

  // Same message for both cases so attackers cannot discover which emails exist
  if (!valid) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.status(200).json({
    message: "Login successful",
    token: signToken(user._id),
    user: publicUser(user),
  });
};

// GET /api/auth/profile (protected)
const getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.status(200).json({ user: publicUser(user) });
};

module.exports = { registerUser, loginUser, getProfile };
