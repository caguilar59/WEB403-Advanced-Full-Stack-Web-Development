const mongoose = require("mongoose");

const performanceSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    date: {
        type: String,
        required: true,
        match: /^\d{4}-\d{2}-\d{2}$/
    },
    metric: {
        type: String,
        required: true,
        enum: [
            "Pitch Velocity",
            "Exit Velocity",
            "Batting Average",
            "Fielding Percentage",
            "60-Yard Dash",
            "Vertical Jump"
        ]
    },
    value: {
        type: Number,
        required: true,
        min: 0
    },
    unit: {
        type: String,
        required: true
    },
    notes: {
        type: String,
        trim: true,
        maxlength: 500,
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model("Performance", performanceSchema);
