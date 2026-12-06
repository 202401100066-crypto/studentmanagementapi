const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Student name is required"],
            trim: true
        },
        rollNumber: {
            type: String,
            required: [true, "Roll number is required"],
            unique: true,
            trim: true
        },
        course: {
            type: String,
            required: [true, "Course is required"],
            trim: true
        },
        age: {
            type: Number,
            min: [1, "Age must be at least 1"]
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);