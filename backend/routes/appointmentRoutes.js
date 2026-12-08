
const express = require("express");

const router = express.Router();

const {
    bookAppointment,
    getMyAppointments,
    cancelAppointment,
    updateAppointmentStatus,
    getDoctorAppointments
} = require("../controllers/appointmentController");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateAppointment = require("../middleware/validateAppointment");

// ========================================
// PATIENT ROUTES
// ========================================

// Book a new appointment
router.post(
    "/",
    authGuard,
    authorize("patient"),
    validateAppointment,
    bookAppointment
);

// Get logged-in patient's appointments
router.get(
    "/my",
    authGuard,
    authorize("patient"),
    getMyAppointments
);

// Cancel patient's own appointment
router.patch(
    "/:id/cancel",
    authGuard,
    authorize("patient"),
    cancelAppointment
);

// ========================================
// DOCTOR ROUTES
// ========================================

// Get appointments assigned to logged-in doctor
router.get(
    "/doctor",
    authGuard,
    authorize("doctor"),
    getDoctorAppointments
);

// Update appointment status
router.patch(
    "/:id/status",
    authGuard,
    authorize("doctor"),
    updateAppointmentStatus
);

module.exports = router;
