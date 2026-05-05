const mongoose = require("mongoose");

const devSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  skills: [String],
  experience: Number,
  bio: String,

  pricing: {
    hourly: Number,
    daily: Number,
    weekly: Number,
    monthly: Number
  },

  availability: {
    type: String,
    enum: ["available", "busy"],
    default: "available"
  },

  rating: { type: Number, default: 0 },

  isApproved: { type: Boolean, default: true }
});

module.exports = mongoose.model("Developer", devSchema);