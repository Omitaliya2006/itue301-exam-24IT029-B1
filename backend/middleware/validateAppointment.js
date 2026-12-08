
const mongoose = require("mongoose");

const allowedTimeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30"
];

const allowedVisitTypes = ["in-person", "video"];

function validateAppointment(req, res, next) {
    const { doctorId, date, timeSlot, visitType } = req.body;

    if (!doctorId || !mongoose.isValidObjectId(doctorId)) {
        return res.status(400).json({
            success: false,
            message: "Valid doctor ID is required."
        });
    }

    if (
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        return res.status(400).json({
            success: false,
            message: "Date must be in YYYY-MM-DD format."
        });
    }

    const [year, month, day] = date.split("-").map(Number);
    const appointmentDate = new Date(year, month - 1, day);

    if (
        appointmentDate.getFullYear() !== year ||
        appointmentDate.getMonth() !== month - 1 ||
        appointmentDate.getDate() !== day
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid appointment date."
        });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (appointmentDate < today) {
        return res.status(400).json({
            success: false,
            message: "Appointment date cannot be in the past."
        });
    }

    if (!allowedTimeSlots.includes(timeSlot)) {
        return res.status(400).json({
            success: false,
            message: "Invalid appointment time slot."
        });
    }

    if (!allowedVisitTypes.includes(visitType)) {
        return res.status(400).json({
            success: false,
            message: "Visit type must be in-person or video."
        });
    }

    next();
}

module.exports = validateAppointment;
