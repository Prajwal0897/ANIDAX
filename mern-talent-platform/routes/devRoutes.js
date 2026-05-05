const router = require("express").Router();
const { createProfile, getDevelopers } = require("../controllers/devController");

router.post("/", createProfile);
router.get("/", getDevelopers);

module.exports = router;