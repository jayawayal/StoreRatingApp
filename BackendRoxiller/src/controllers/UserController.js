const Usermodel = require("../models/Usermodel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// Register user
exports.UserAdd = async (req, res) => {
  try {
    let { name, email, password, address, role } = req.body;
    if (role) role = role.trim().toUpperCase();

    const adminExists = await Usermodel.findAdmin();
    if (!adminExists && role !== "ADMIN") {
      return res.status(403).json({ message: "First user must be an ADMIN." });
    }

    const result = await Usermodel.adduser(name, email, password, address, role);
    res.status(result.code).send(result.message);
  } catch (err) {
    console.error(err);
    res.status(err.code || 500).send(err.message || "Unknown error occurred");
  }
};

// Login
exports.validateUser = (req, res) => {
  const { email, password } = req.body;

  Usermodel.validateUser(email, password)
    .then(result => {
      const user = result[0];
      const payload = { user_id: user.user_id, email: user.email, role: user.role };
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

      res.json({
        message: `${user.role} Login Successful`,
        token,
        role: user.role.toLowerCase(),
        user_id: user.user_id
      });
    })
    .catch(err => {
      console.error(err);
      res.status(401).json({ message: err.message || "Invalid credentials" });
    });
};

// Get Profile
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const user = await Usermodel.getUserProfile(userId);

    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.json({ success: true, data: user });
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Update Profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { name, email, address } = req.body;

    if (!name || !email || !address) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    await Usermodel.updateUserProfile(userId, name, email, address);
    res.json({ success: true, message: "Profile updated successfully!" });
  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ success: false, message: "Failed to update profile" });
  }
};

// Update Password
exports.updatePassword = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ success: false, message: "Both old and new passwords are required" });
    }

    const user = await Usermodel.getUserPassword(userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ success: false, message: "Old password is incorrect" });

    const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
    if (!regex.test(newPassword)) {
      return res.status(400).json({
        success: false,
        message: "Password must be 8–16 chars, include uppercase & special char"
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await Usermodel.updateUserPassword(userId, hashedPassword);

    res.json({ success: true, message: "Password updated successfully!" });
  } catch (err) {
    console.error("Error updating password:", err);
    res.status(500).json({ success: false, message: "Failed to update password" });
  }
};

// View Users
exports.viewUser = async (req, res) => {
  try {
    const { role } = req.query;
    const result = role
      ? await Usermodel.ViewUserByRole(role.toUpperCase())
      : await Usermodel.ViewAllUsers();

    if (!result || result.length === 0) {
      return res.status(404).json({ success: false, message: "No users found" });
    }

    res.status(200).json({ success: true, data: result });
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// View Owners
exports.viewOwners = async (req, res) => {
  try {
    const result = await Usermodel.ViewUserByRole("OWNER");
    if (!result || result.length === 0) {
      return res.status(404).json({ success: false, message: "No owners found" });
    }

    res.status(200).json({ success: true, data: result });
  } catch (err) {
    console.error("Error fetching owners:", err);
    res.status(500).json({ success: false, message: "Error fetching owners" });
  }
};
