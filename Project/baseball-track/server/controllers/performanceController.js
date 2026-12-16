const Performance = require("../models/Performance");

const metricUnits = {
    "Pitch Velocity": "mph",
    "Exit Velocity": "mph",
    "Batting Average": "AVG",
    "Fielding Percentage": "%",
    "60-Yard Dash": "sec",
    "Vertical Jump": "in"
};

function validateEntry({ date, metric, value, notes }) {
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return "Choose a valid date.";
    }
    if (!Object.hasOwn(metricUnits, metric)) {
        return "Choose a valid performance metric.";
    }
    if ((typeof value !== "number" && typeof value !== "string") || String(value).trim() === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return "Enter a valid measurement greater than or equal to zero.";
    }
    if (metric === "Batting Average" && Number(value) > 1) {
        return "Enter batting average as a decimal between 0 and 1 (for example, .325).";
    }
    if (metric === "Fielding Percentage" && Number(value) > 100) {
        return "Fielding percentage must be between 0 and 100.";
    }
    if (notes !== undefined && (typeof notes !== "string" || notes.length > 500)) {
        return "Notes must be 500 characters or fewer.";
    }
    return null;
}

function entryFields(body) {
    return {
        date: body.date,
        metric: body.metric,
        value: Number(body.value),
        unit: metricUnits[body.metric],
        notes: typeof body.notes === "string" ? body.notes.trim() : ""
    };
}

async function getPerformanceEntries(req, res) {
    try {
        const entries = await Performance.find({ user: req.user._id })
            .sort({ date: -1, createdAt: -1 });
        return res.json({ entries });
    } catch (error) {
        console.error("Performance retrieval failed:", error.message);
        return res.status(500).json({ message: "Unable to load performance entries." });
    }
}

async function createPerformanceEntry(req, res) {
    const validationError = validateEntry(req.body);
    if (validationError) return res.status(400).json({ message: validationError });

    try {
        const entry = await Performance.create({
            ...entryFields(req.body),
            user: req.user._id
        });
        return res.status(201).json({ message: "Performance entry saved.", entry });
    } catch (error) {
        console.error("Performance save failed:", error.message);
        return res.status(500).json({ message: "Unable to save performance entry." });
    }
}

async function updatePerformanceEntry(req, res) {
    const validationError = validateEntry(req.body);
    if (validationError) return res.status(400).json({ message: validationError });

    try {
        const entry = await Performance.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            entryFields(req.body),
            { new: true, runValidators: true }
        );
        if (!entry) return res.status(404).json({ message: "Performance entry not found." });
        return res.json({ message: "Performance entry updated.", entry });
    } catch (error) {
        console.error("Performance update failed:", error.message);
        return res.status(400).json({ message: "Unable to update this performance entry." });
    }
}

async function deletePerformanceEntry(req, res) {
    try {
        const entry = await Performance.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });
        if (!entry) return res.status(404).json({ message: "Performance entry not found." });
        return res.json({ message: "Performance entry deleted." });
    } catch (error) {
        console.error("Performance deletion failed:", error.message);
        return res.status(400).json({ message: "Unable to delete this performance entry." });
    }
}

module.exports = {
    getPerformanceEntries,
    createPerformanceEntry,
    updatePerformanceEntry,
    deletePerformanceEntry
};
