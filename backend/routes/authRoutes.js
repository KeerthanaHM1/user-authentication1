const express = require("express");
const passport = require("passport");
const User = require("../models/user");
const router = express.Router();

// ====== 📝 Register ======
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  // Log input to debug if frontend is sending data
  console.log("📥 Register request:", req.body);

  try {
    // Check if username already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "Username already exists!" });
    }

    // Create new user
    const user = new User({ username, password });
    await user.save();

    res.json({ message: "✅ User registered successfully!" });
  } catch (error) {
    console.error("❌ Registration error:", error);
    res.status(400).json({ message: "Error registering user" });
  }
});

// ====== 🔐 Login ======
router.post("/login", passport.authenticate("local"), (req, res) => {
  res.json({ message: "✅ Login successful" });
});

// ====== 🚪 Logout ======
router.get("/logout", (req, res) => {
  req.logout(() => res.json({ message: "🚪 Logged out" }));
});

module.exports = router;
