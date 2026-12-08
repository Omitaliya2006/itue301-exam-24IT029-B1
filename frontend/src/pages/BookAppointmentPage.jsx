
import { useEffect, useState } from "react";

function BookAppointmentPage() {
    const [doctors, setDoctors] = useState([]);
    const [doctor, setDoctor] = useState("");
    const [date, setDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");
    const [visitType, setVisitType] = useState("in-person");
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const timeSlots = [
        "09:00", "09:30", "10:00", "10:30",
        "11:00", "11:30", "12:00", "12:30"
    ];

    useEffect(() => {
        async function fetchDoctors() {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/doctors`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to load doctors");
                }

                setDoctors(
                    Array.isArray(data) ? data : data.doctors || []
                );

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchDoctors();
    }, []);

    const selectedDoctor = doctors.find(
        item => item._id === doctor
    );

    const payableFee = selectedDoctor
        ? visitType === "video"
            ? Math.round(selectedDoctor.consultationFee * 0.8)
            : selectedDoctor.consultationFee
        : 0;

    async function handleBooking(e) {
        e.preventDefault();

        setError("");
        setSuccess("");
        setBooking(true);

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/appointments`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    },
                    body: JSON.stringify({
                        doctorId: doctor,
                        date,
                        timeSlot,
                        visitType
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to book appointment"
                );
            }

            const appointment = data.appointment || data;

            setSuccess(
                `Appointment booked successfully! Your Appointment Number is ${appointment.appointmentNo}`
            );

            setDoctor("");
            setDate("");
            setTimeSlot("");
            setVisitType("in-person");

        } catch (err) {
            setError(err.message);
        } finally {
            setBooking(false);
        }
    }

    return (
        <div className="page-container">
            <h1>Book Appointment</h1>
            <p>Select your doctor and preferred appointment time.</p>

            {loading ? (
                <p>Loading doctors...</p>
            ) : (
                <form className="booking-form" onSubmit={handleBooking}>
                    <label>Select Doctor</label>

                    <select
                        value={doctor}
                        onChange={e => setDoctor(e.target.value)}
                        required
                    >
                        <option value="">Choose Doctor</option>

                        {doctors
                            .filter(item => item.isAvailable !== false)
                            .map(item => (
                                <option key={item._id} value={item._id}>
                                    {item.name} - {item.specialization}
                                    (₹{item.consultationFee})
                                </option>
                            ))}
                    </select>

                    <label>Select Date</label>

                    <input
                        type="date"
                        value={date}
                        min={new Date().toLocaleDateString("en-CA")}
                        onChange={e => setDate(e.target.value)}
                        required
                    />

                    <label>Select Time Slot</label>

                    <select
                        value={timeSlot}
                        onChange={e => setTimeSlot(e.target.value)}
                        required
                    >
                        <option value="">Choose Time Slot</option>

                        {timeSlots.map(slot => (
                            <option key={slot} value={slot}>
                                {slot}
                            </option>
                        ))}
                    </select>

                    <label>Visit Type</label>

                    <select
                        value={visitType}
                        onChange={e => setVisitType(e.target.value)}
                    >
                        <option value="in-person">In-Person</option>
                        <option value="video">Video</option>
                    </select>

                    <div className="fee-display">
                        Payable fee: ₹{payableFee}
                    </div>

                    {error && <p className="error">{error}</p>}
                    {success && <p className="success">{success}</p>}

                    <button
                        type="submit"
                        disabled={!selectedDoctor || !date || !timeSlot || booking}
                    >
                        {booking ? "Booking..." : "Book Appointment"}
                    </button>
                </form>
            )}
        </div>
    );
}

export default BookAppointmentPage;
