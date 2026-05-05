const ClientRequest = require("../models/ClientRequest");
const Developer = require("../models/Developer");

exports.createRequest = async (req, res) => {
  try {
    const request = await ClientRequest.create(req.body);

    const matches = await Developer.find({
      skills: { $in: request.requiredSkills },
      availability: "available"
    });

    res.json({ request, matches });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyRequests = async (req, res) => {
  try {
    const requests = await ClientRequest.find({
      userId: req.user.id
    });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};