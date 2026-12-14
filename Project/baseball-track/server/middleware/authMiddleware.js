const crypto = require("crypto");
const User = require("../models/User");

async function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication required."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const parts = token.split(".");

        if (parts.length !== 3) {
            return res.status(401).json({
                message: "Invalid token."
            });
        }

        const [header, payload, signature] = parts;

        const tokenHeader = JSON.parse(
            Buffer.from(header, "base64url").toString()
        );

        if (tokenHeader.alg !== "HS256") {
            return res.status(401).json({
                message: "Invalid token."
            });
        }

        const expectedSignature = crypto
            .createHmac("sha256", process.env.JWT_SECRET)
            .update(`${header}.${payload}`)
            .digest();

        const actualSignature = Buffer.from(
            signature,
            "base64url"
        );

        if (
            actualSignature.length !== expectedSignature.length ||
            !crypto.timingSafeEqual(
                actualSignature,
                expectedSignature
            )
        ) {
            return res.status(401).json({
                message: "Invalid token."
            });
        }

        const decoded = JSON.parse(
            Buffer.from(payload, "base64url").toString()
        );

        if (
            typeof decoded.sub !== "string" ||
            !Number.isFinite(decoded.exp) ||
            decoded.exp <= Math.floor(Date.now() / 1000)
        ) {
            return res.status(401).json({
                message: "Token expired or invalid."
            });
        }

        const user = await User.findById(decoded.sub).select("_id");

        if (!user) {
            return res.status(401).json({
                message: "User account not found."
            });
        }

        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
}

module.exports = authenticateToken;
