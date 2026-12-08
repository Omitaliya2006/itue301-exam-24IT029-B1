
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Doctor = require("./models/Doctor");

async function createDoctor() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = "doctor@medislot.com";
        const password = "Doctor@123";

        const hashedPassword = await bcrypt.hash(password, 10);

        let user = await User.findOne({ email });

        if (!user) {
            user = new User({
                name: "Dr. Rahul Patel",
                email,
                password: hashedPassword,
                phone: "9876543210",
                role: "doctor"
            });
        } else {
            user.name = "Dr. Rahul Patel";
            user.password = hashedPassword;
            user.phone = "9876543210";
            user.role = "doctor";
        }

        await user.save();

        let doctor = await Doctor.findOne({
            name: "Dr. Rahul Patel"
        });

        if (!doctor) {
            doctor = await Doctor.create({
                name: "Dr. Rahul Patel",
                specialization: "General Physician",
                consultationFee: 500,
                isAvailable: true
            });
        }

        console.log("Doctor account ready!");
        console.log("Email:", email);
        console.log("Password:", password);
        console.log("User ID:", user._id);
        console.log("Doctor ID:", doctor._id);

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createDoctor();
