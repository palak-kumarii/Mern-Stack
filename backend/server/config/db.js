const mongoose = require("mongoose");
require("dotenv").config();

const createDB = async() => {
    try {
        // Connect to MongoDB using the URL from .env
        await mongoose.connect(process.env.MONGO_URL);
        console.log("✅ Database connected successfully");

        // Optional: Log connection events
        mongoose.connection.on("error", (err) => {
            console.error("❌ Mongoose connection error:", err);
        });

        mongoose.connection.on("disconnected", () => {
            console.warn("⚠️ Mongoose disconnected");
        });
    } catch (err) {
        console.error("❌ Database connection failed:", err.message);
        process.exit(1); // Stop server if DB is not connected
    }
};

module.exports = createDB;