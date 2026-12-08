
const Doctor = require("../models/Doctor");

// Get all doctors
async function getDoctors(req, res, next) {
    try {
        const doctors = await Doctor.find().select(
            "name specialization consultationFee isAvailable"
        );

        res.status(200).json({
            success: true,
            count: doctors.length,
            doctors
        });
    } catch (error) {
        next(error);
    }
}

// Toggle doctor availability
async function toggleAvailability(req, res, next) {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found."
            });
        }

        doctor.isAvailable = !doctor.isAvailable;

        await doctor.save();

        res.status(200).json({
            success: true,
            message: "Doctor availability updated successfully.",
            doctor
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getDoctors,
    toggleAvailability
};
