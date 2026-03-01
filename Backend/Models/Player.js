const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true,
    unique: true 
  },
  number: Number,
  position: {
    type: String,
    enum: ["GK", "DEF", "MID", "FWD"],
  },
  phone: {
    type: String,
    trim: true
  },
  stats: {
    goals: { type: Number, default: 0 },
    assists: { type: Number, default: 0 },
    minutesPlayed: { type: Number, default: 0 }
  }
}, { timestamps: true });

module.exports = mongoose.model('Player', playerSchema);