
const User = require("../models/User");

const {
    hashPassword,
    passwordMatches,
    issueToken
} = require("../utils/authUtils");

function publicUser(user) {
    return {
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email
    };
}

async function signup(req, res) {
    try {
        const { firstName, lastName, email, password } = req.body;

        if (
            ![firstName, lastName, email, password].every(
                (value) => typeof value === "string" && value.trim()
            )
        ) {
            return res.status(400).json({
                message: "Please complete every field."
            });
        }

        if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
            return res.status(400).json({
                message: "Enter a valid email address."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (await User.exists({ email: normalizedEmail })) {
            return res.status(409).json({
                message: "An account with that email already exists."
            });
        }

        const user = await User.create({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: normalizedEmail,
            passwordHash: await hashPassword(password)
        });

        return res.status(201).json({
            user: publicUser(user),
            token: issueToken(user)
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "An account with that email already exists."
            });
        }

        console.error("Signup failed:", error.message);

        return res.status(500).json({
            message: "Unable to create your account right now."
        });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Enter your email and password."
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        const matches = user &&
            await passwordMatches(password, user.passwordHash);

        if (!matches) {
            return res.status(401).json({
                message: "Email or password is incorrect."
            });
        }

        return res.json({
            user: publicUser(user),
            token: issueToken(user)
        });

    } catch (error) {
        console.error("Login failed:", error.message);

        return res.status(500).json({
            message: "Unable to sign in right now."
        });
    }
}

module.exports = {
    signup,
    login
};
