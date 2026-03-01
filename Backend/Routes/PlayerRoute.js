const express = require("express");
const Player = require("../Models/Player");
const User = require("../Models/User");
const protect = require("../Middleware/Protect");
const router = express.Router();

// Get all players (any logged-in user)
router.get("/", protect, async (req, res) => {
  // Make sure player docs exist for all users with role "player"
  const players = await Player.find().populate("user", "-password");

  res.json(players);
});

// Get your own profile (player)
router.get("/me", protect, async (req, res) => {
  let player = await Player.findOne({ user: req.user._id }).populate(
    "user",
    "-password"
  );

  // Auto-create player doc if not exists
  if (!player) {
    player = await Player.create({ user: req.user._id });
    player = await Player.findById(player._id).populate("user", "-password");
  }

  res.json(player);
});

// Update your own profile (player only)
router.put("/me", protect, async (req, res) => {
  let player = await Player.findOne({ user: req.user._id });

  if (!player) {
    player = await Player.create({ user: req.user._id });
  }

  const { number, position, phone } = req.body;
  if (number !== undefined) player.number = number;
  if (position !== undefined) player.position = position;
  if (phone !== undefined) player.phone = phone;

  await player.save();

  // Populate user before sending
  player = await Player.findById(player._id).populate("user", "-password");

  res.json(player);
});

module.exports = router;