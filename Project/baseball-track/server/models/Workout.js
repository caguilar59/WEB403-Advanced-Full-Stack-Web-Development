
const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    date: {
        type: String,
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    type: {
        type: String,
        required: true,
        enum: [
            "Pitching",
            "Hitting",
            "Fielding",
            "Strength Training",
            "Conditioning"
        ]
    },

    duration: {
        type: Number,
        required: true,
        min: 1
    },

    notes: {
        type: String,
        default: ""
    }

}, { timestamps: true });

module.exports = mongoose.model("Workout", workoutSchema);
