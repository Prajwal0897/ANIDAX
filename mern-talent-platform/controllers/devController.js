const Developer = require("../models/Developer");

exports.createProfile = async (req, res) => {
  try {
    const dev = await Developer.create(req.body);
    res.json(dev);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDevelopers = async (req, res) => {
  try {
    const { skill, type } = req.query;

    let query = { isApproved: true };

    if (skill) {
      query.skills = { $in: [skill] };
    }

    const devs = await Developer.find(query);

    res.json(devs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};