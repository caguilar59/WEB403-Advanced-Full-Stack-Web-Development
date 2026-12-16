const express = require("express");
const router = express.Router();

const requireSession = require("../middleware/authMiddleware");
const {
    getPerformanceEntries,
    createPerformanceEntry,
    updatePerformanceEntry,
    deletePerformanceEntry
} = require("../controllers/performanceController");

router.use(requireSession);
router.get("/", getPerformanceEntries);
router.post("/", createPerformanceEntry);
router.put("/:id", updatePerformanceEntry);
router.delete("/:id", deletePerformanceEntry);

module.exports = router;
