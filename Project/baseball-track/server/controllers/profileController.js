const User = require("../models/User");
const { hashPassword, passwordMatches } = require("../utils/authUtils");

function profileData(user) {
    return {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        createdAt: user.createdAt
    };
}

async function getProfile(req, res) {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: "Profile not found." });
        }

        return res.json({ user: profileData(user) });
    } catch (error) {
        console.error("Profile retrieval failed:", error.message);
        return res.status(500).json({ message: "Unable to load your profile." });
    }
}

async function updateProfile(req, res) {
    try {
        const { firstName, lastName, email } = req.body;

        if (![firstName, lastName, email].every((value) => typeof value === "string" && value.trim())) {
            return res.status(400).json({ message: "First name, last name, and email are required." });
        }

        const normalizedEmail = email.trim().toLowerCase();
        if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
            return res.status(400).json({ message: "Enter a valid email address." });
        }

        const user = await User.findByIdAndUpdate(
            req.user._id,
            {
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: normalizedEmail
            },
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({ message: "Profile not found." });
        }

        return res.json({
            message: "Profile updated successfully.",
            user: profileData(user)
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "That email address is already in use." });
        }

        console.error("Profile update failed:", error.message);
        return res.status(500).json({ message: "Unable to update your profile." });
    }
}

async function changePassword(req, res) {
    try {
        const { currentPassword, newPassword } = req.body;

        if (typeof currentPassword !== "string" || !currentPassword || typeof newPassword !== "string" || !newPassword) {
            return res.status(400).json({ message: "Enter your current password and a new password." });
        }
        if (newPassword.length < 8) {
            return res.status(400).json({ message: "Your new password must be at least 8 characters." });
        }

        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: "Profile not found." });

        const currentPasswordIsValid = await passwordMatches(currentPassword, user.passwordHash);
        if (!currentPasswordIsValid) {
            return res.status(401).json({ message: "Your current password is incorrect." });
        }

        const samePassword = await passwordMatches(newPassword, user.passwordHash);
        if (samePassword) {
            return res.status(400).json({ message: "Choose a new password different from your current one." });
        }

        user.passwordHash = await hashPassword(newPassword);
        await user.save();

        return res.json({ message: "Password changed successfully." });
    } catch (error) {
        console.error("Password change failed:", error.message);
        return res.status(500).json({ message: "Unable to change your password." });
    }
}

module.exports = { getProfile, updateProfile, changePassword };
