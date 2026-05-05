const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  developerId: { type: mongoose.Schema.Types.ObjectId, ref: "Developer" },

  hiringType: String,
  price: Number,

  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending"
  }
});

module.exports = mongoose.model("Match", matchSchema);