
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
    {
        appointmentNo: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        patientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        doctorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Doctor",
            required: true
        },

        date: {
            type: Date,
            required: true
        },

        timeSlot: {
            type: String,
            required: true,
            enum: [
                "09:00",
                "09:30",
                "10:00",
                "10:30",
                "11:00",
                "11:30",
                "12:00",
                "12:30"
            ]
        },

        visitType: {
            type: String,
            required: true,
            enum: ["in-person", "video"]
        },

        fee: {
            type: Number,
            required: true,
            min: 0
        },

        status: {
            type: String,
            enum: [
                "booked",
                "checked-in",
                "in-consultation",
                "completed",
                "cancelled"
            ],
            default: "booked",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
