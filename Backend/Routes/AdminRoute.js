const express = require("express");
const User = require("../Models/User");
const protect = require("../Middleware/Protect.js");
const authorize = require("../Middleware/RolesMiddleware.js");

const router = express.Router();

// Get pending users
router.get("/pending", protect, authorize("admin"), async (req, res) => {
  const users = await User.find({ role: "pending" });
  res.json(users);
});


const sendEmail = require("../Middleware/Sendemail.js");

router.put("/approve/:id", protect, authorize("admin"), async (req, res) => {
  const { role } = req.body;

  if (!["player", "coach"].includes(role))
    return res.status(400).json({ message: "Invalid role" });

  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.role = role;
  user.isApproved = true;
  await user.save();

  await sendEmail({
    to: user.email,
    subject: "Your Account Has Been Approved 🎉",
    html: `
      <h2>Welcome ${user.name}!</h2>
      <p>Your account has been approved as <strong>${role}</strong>.</p>
      <p>You can now log in and start using the platform.</p>
      <br/>
      <p>Best regards,<br/>Your App Team</p>
    `,
  });

  res.json({ message: `User approved as ${role}` });
});

module.exports = router;