const Workout = require("../models/Workout");

const allowedTypes = [
    "Pitching",
    "Hitting",
    "Fielding",
    "Strength Training",
    "Conditioning"
];

// CREATE WORKOUT
async function createWorkout(req, res) {
    try {
        const { date, title, type, duration, notes } = req.body;

        if (
            typeof date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
            typeof title !== "string" ||
            !title.trim() ||
            !allowedTypes.includes(type) ||
            !Number.isFinite(Number(duration)) ||
            Number(duration) < 1
        ) {
            return res.status(400).json({
                message: "Please provide valid workout information."
            });
        }

        const workout = await Workout.create({
            user: req.user._id,
            date,
            title: title.trim(),
            type,
            duration: Number(duration),
            notes: typeof notes === "string" ? notes : ""
        });

        return res.status(201).json({
            message: "Workout created successfully!",
            workout
        });

    } catch (error) {
        console.error("Workout creation failed:", error.message);

        return res.status(500).json({
            message: "Unable to save workout."
        });
    }
}

// GET WORKOUTS
async function getWorkouts(req, res) {
    try {
        const workouts = await Workout.find({
            user: req.user._id
        }).sort({
            date: -1,
            createdAt: -1
        });

        return res.json({ workouts });

    } catch (error) {
        console.error("Unable to retrieve workouts:", error.message);

        return res.status(500).json({
            message: "Unable to retrieve workouts."
        });
    }
}

// UPDATE WORKOUT
async function updateWorkout(req, res) {
    try {
        const { date, title, type, duration, notes } = req.body;

        if (
            typeof date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
            typeof title !== "string" ||
            !title.trim() ||
            !allowedTypes.includes(type) ||
            !Number.isFinite(Number(duration)) ||
            Number(duration) < 1
        ) {
            return res.status(400).json({
                message: "Please provide valid workout information."
            });
        }

        const workout = await Workout.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                date,
                title: title.trim(),
                type,
                duration: Number(duration),
                notes: typeof notes === "string" ? notes : ""
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!workout) {
            return res.status(404).json({
                message: "Workout not found."
            });
        }

        return res.json({
            message: "Workout updated successfully!",
            workout
        });

    } catch (error) {
        console.error("Workout update failed:", error.message);

        return res.status(500).json({
            message: "Unable to update workout."
        });
    }
}

// DELETE WORKOUT
async function deleteWorkout(req, res) {
    try {
        const workout = await Workout.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!workout) {
            return res.status(404).json({
                message: "Workout not found."
            });
        }

        return res.json({
            message: "Workout deleted successfully!"
        });

    } catch (error) {
        console.error("Workout deletion failed:", error.message);

        return res.status(500).json({
            message: "Unable to delete workout."
        });
    }
}

// EXPORT ALL FUNCTIONS
module.exports = {
    createWorkout,
    getWorkouts,
    updateWorkout,
    deleteWorkout
};
