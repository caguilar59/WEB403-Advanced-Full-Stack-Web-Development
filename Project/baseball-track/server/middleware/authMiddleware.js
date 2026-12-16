const User = require("../models/User");

async function requireSession(req, res, next) {
    if (!req.session?.userId) {
        return res.status(401).json({ message: "Please sign in to continue." });
    }

    try {
        const user = await User.findById(req.session.userId).select("_id");
        if (!user) {
            req.session.destroy(() => {});
            return res.status(401).json({ message: "Your account could not be found. Please sign in again." });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Session authentication failed:", error.message);
        return res.status(500).json({ message: "Unable to verify your session." });
    }
}

module.exports = requireSession;
