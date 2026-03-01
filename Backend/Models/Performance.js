const mongoose = require('mongoose');

const performanceSchema = new mongoose.Schema({
  event: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Event",
    required: true 
  },
  player: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Player",
    required: true 
  },
  goals: { type: Number, default: 0, min: 0 },
  assists: { type: Number, default: 0, min: 0 },
  minutesPlayed: { type: Number, default: 0, min: 0 }
}, { timestamps: true });

performanceSchema.index({ event: 1, player: 1 }, { unique: true });

module.exports = mongoose.model('Performance', performanceSchema);