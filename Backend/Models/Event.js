const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Please add a title'],
    trim: true 
  },
  type: {
    type: String,
    required: true,
    enum: ["training", "match", "meeting"]
  },
  date: {
    type: Date,
    required: [true, 'Please add a date and time']
  },
  location: String,
  createdBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true 
  },
  participants: [
    {
      player: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Player" 
      },
      status: {
        type: String,
        enum: ["pending", "present", "absent"],
        default: "pending"
      }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);