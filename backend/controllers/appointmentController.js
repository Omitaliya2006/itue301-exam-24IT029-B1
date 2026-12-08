
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// Book a new appointment
async function bookAppointment(req, res, next) {
    try {
        const { doctorId, date, timeSlot, visitType } = req.body;

        const doctor = await Doctor.findById(doctorId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found."
            });
        }

        if (!doctor.isAvailable) {
            return res.status(400).json({
                success: false,
                message: "Doctor is currently unavailable."
            });
        }

        // Check whether the slot is already booked
        const appointmentDate = new Date(`${date}T00:00:00`);

        const existingAppointment = await Appointment.findOne({
            doctorId,
            date: {
                $gte: appointmentDate,
                $lt: new Date(
                    appointmentDate.getTime() + 24 * 60 * 60 * 1000
                )
            },
            timeSlot,
            status: { $ne: "cancelled" }
        });

        if (existingAppointment) {
            return res.status(409).json({
                success: false,
                message: "This appointment slot is already booked."
            });
        }

        // Calculate consultation fee
        const fee = visitType === "video"
            ? Math.round(doctor.consultationFee * 0.8)
            : doctor.consultationFee;

        const appointmentNo =
            "MED" + Date.now() + Math.floor(Math.random() * 1000);

        const appointment = await Appointment.create({
            appointmentNo,
            patientId: req.user.id,
            doctorId,
            date: appointmentDate,
            timeSlot,
            visitType,
            fee,
            status: "booked"
        });

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully.",
            appointment
        });

    } catch (error) {
        next(error);
    }
}

// Get appointments of logged-in patient
async function getMyAppointments(req, res, next) {
    try {
        const appointments = await Appointment.find({
            patientId: req.user.id
        })
            .populate("doctorId", "name specialization")
            .sort({ date: -1, createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {
        next(error);
    }
}

// Cancel appointment (owner only)
async function cancelAppointment(req, res, next) {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found."
            });
        }

        if (appointment.patientId.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You cannot cancel another patient's appointment."
            });
        }

        if (appointment.status !== "booked") {
            return res.status(400).json({
                success: false,
                message: "Only booked appointments can be cancelled."
            });
        }

        appointment.status = "cancelled";

        await appointment.save();

        res.status(200).json({
            success: true,
            message: "Appointment cancelled successfully.",
            appointment
        });

    } catch (error) {
        next(error);
    }
}

// Update appointment status (doctor)
async function updateAppointmentStatus(req, res, next) {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found."
            });
        }

        // Verify that the appointment belongs to this doctor
        const doctor = await Doctor.findOne({
            userId: req.user.id
        });

        if (
            !doctor ||
            appointment.doctorId.toString() !== doctor._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "You cannot update another doctor's appointment."
            });
        }

        const statusFlow = {
            booked: "checked-in",
            "checked-in": "in-consultation",
            "in-consultation": "completed"
        };

        const nextStatus = statusFlow[appointment.status];

        if (!nextStatus) {
            return res.status(400).json({
                success: false,
                message: "Appointment cannot move to the next status."
            });
        }

        appointment.status = nextStatus;

        await appointment.save();

        res.status(200).json({
            success: true,
            message: "Appointment status updated successfully.",
            appointment
        });

    } catch (error) {
        next(error);
    }
}

// Get appointments assigned to the logged-in doctor
async function getDoctorAppointments(req, res, next) {
    try {
        const doctor = await Doctor.findOne({
            userId: req.user.id
        });

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor profile not found."
            });
        }

        const appointments = await Appointment.find({
            doctorId: doctor._id
        })
            .populate("patientId", "name email phone")
            .populate("doctorId", "name specialization")
            .sort({ date: 1, timeSlot: 1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    bookAppointment,
    getMyAppointments,
    cancelAppointment,
    updateAppointmentStatus,
    getDoctorAppointments
};
