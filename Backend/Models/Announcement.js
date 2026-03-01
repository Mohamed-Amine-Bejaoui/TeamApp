const mongoose = require('mongoose');

const AnnouncementSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Please add a title'],
    trim: true 
  },
  message: { 
    type: String, 
    required: [true, 'Please add a message'] 
  },
  createdBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true 
  },
  target: {
    type: String,
    enum: ["all", "coaches", "players"],
    default: "all"
  }
}, { timestamps: true });

module.exports = mongoose.model('Announcement', AnnouncementSchema);