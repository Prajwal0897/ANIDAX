const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  requiredSkills: [String],

  hiringType: {
    type: String,
    enum: ["hourly", "daily", "weekly", "monthly"]
  },

  budget: Number,
  description: String,

  status: {
    type: String,
    default: "open"
  }
});

module.exports = mongoose.model("ClientRequest", clientSchema);