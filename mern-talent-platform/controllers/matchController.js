const Match = require("../models/Match");
const Developer = require("../models/Developer");

exports.getDevMatches = async (req, res) => {
  try {
    // find developer profile using logged-in user
    const dev = await Developer.findOne({ userId: req.user.id });

    if (!dev) {
      return res.status(404).json({ msg: "Developer profile not found" });
    }

    const matches = await Match.find({
      developerId: dev._id
    }).populate("clientId", "name email");

    res.json(matches);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.createMatch = async (req, res) => {
  try {
    const match = await Match.create({
      ...req.body,
      clientId: req.user.id // auto from token
    });

    res.json(match);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};