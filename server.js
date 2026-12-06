
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const studentRoutes = require("./routes/studentRoutes");

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
const mongoUri = process.env.MONGO_URI;

if (mongoUri && !mongoUri.includes("<db_password>")) {
    mongoose.connect(mongoUri)
        .then(() => {
            console.log("MongoDB Connected Successfully");
        })
        .catch((error) => {
            console.error("MongoDB Connection Error:", error.message);
        });
} else {
    console.warn("MongoDB not connected: replace <db_password> in .env with the real database password.");
}

// Test Route
app.get("/", (req, res) => {
    res.send("Student Management API is Running!");
});

app.use("/api/students", studentRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
