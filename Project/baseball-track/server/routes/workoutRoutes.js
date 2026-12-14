const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");

const {
    createWorkout,
    getWorkouts,
    updateWorkout,
    deleteWorkout
} = require("../controllers/workoutController");

// Get all workouts
router.get("/", authenticateToken, getWorkouts);

// Create a workout
router.post("/", authenticateToken, createWorkout);

// Update a workout
router.put("/:id", authenticateToken, updateWorkout);

// Delete a workout
router.delete("/:id", authenticateToken, deleteWorkout);

module.exports = router;
