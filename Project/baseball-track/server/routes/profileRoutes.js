const express = require("express");
const router = express.Router();

const requireSession = require("../middleware/authMiddleware");
const { getProfile, updateProfile, changePassword } = require("../controllers/profileController");

router.use(requireSession);
router.get("/", getProfile);
router.put("/", updateProfile);
router.put("/password", changePassword);

module.exports = router;
