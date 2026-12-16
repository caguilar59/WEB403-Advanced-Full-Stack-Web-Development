const express = require("express");
const router = express.Router();

const {
    signup,
    login,
    logout,
    currentSession
} = require("../controllers/authController");
const requireSession = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", requireSession, currentSession);
router.post("/logout", requireSession, logout);

module.exports = router;
