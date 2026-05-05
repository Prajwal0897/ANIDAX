const router = require("express").Router();
const auth = require("../middleware/auth");
const { createMatch, getDevMatches  } = require("../controllers/matchController");

router.post("/", createMatch);
router.get("/dev", auth, getDevMatches);

module.exports = router;
