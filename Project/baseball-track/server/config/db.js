const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect(process.env.MONGODB_URI, {
        dbName: "baseball-track"
    });
    console.log(`Connected to MongoDB database: ${mongoose.connection.name}`);
}

module.exports = connectDB;
