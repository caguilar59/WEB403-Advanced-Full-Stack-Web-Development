const express = require("express");
const router = express.Router();

const requireSession = require("../middleware/authMiddleware");

const {
    createWorkout,
    getWorkouts,
    updateWorkout,
    deleteWorkout
} = require("../controllers/workoutController");

// Get all workouts
router.get("/", requireSession, getWorkouts);

// Create a workout
router.post("/", requireSession, createWorkout);

// Update a workout
router.put("/:id", requireSession, updateWorkout);

// Delete a workout
router.delete("/:id", requireSession, deleteWorkout);

module.exports = router;
