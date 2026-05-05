const router = require("express").Router();
const auth = require("../middleware/auth");
const {
  createRequest,
  getMyRequests
} = require("../controllers/clientController");

router.post("/", createRequest);
router.get("/my", auth, getMyRequests);

module.exports = router;