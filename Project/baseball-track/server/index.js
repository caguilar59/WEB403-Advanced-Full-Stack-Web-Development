require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;

const authRoutes = require("./routes/authRoutes");
const workoutRoutes = require("./routes/workoutRoutes");
const profileRoutes = require("./routes/profileRoutes");
const performanceRoutes = require("./routes/performanceRoutes");

const cors = require("cors");

const app = express();
const sessionSecret = process.env.SESSION_SECRET;

if (!process.env.MONGODB_URI || !sessionSecret || sessionSecret.length < 32) {
    throw new Error("Set MONGODB_URI and a SESSION_SECRET of at least 32 characters in .env");
}

app.use(express.json());

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

app.use(session({
    name: "baseball-track.sid",
    secret: sessionSecret,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI,
        dbName: "baseball-track",
        collectionName: "sessions",
        ttl: 60 * 60 * 24
    }),
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24
    }
}));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/workouts", workoutRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/performance", performanceRoutes);

// Health Check
app.get("/api/health", (req, res) => {
    res.json({ ok: true });
});

// Serve the React production build from the same Render web service.
if (process.env.NODE_ENV === "production") {
    const buildDirectory = path.join(__dirname, "..", "build");
    app.use(express.static(buildDirectory));
    app.get(/^(?!\/api\/).*/, (req, res) => {
        res.sendFile(path.join(buildDirectory, "index.html"));
    });
}

// Start Server
async function start() {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`API listening on port ${PORT}`);
    });
}

start().catch((error) => {
    console.error("Could not start API:", error.message);
    process.exit(1);
});
