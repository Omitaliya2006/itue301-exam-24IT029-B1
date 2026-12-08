
import { useEffect, useState } from "react";

function DoctorPanel() {

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function fetchAppointments() {

        try {

            setLoading(true);

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/appointments/doctor`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to load appointments");
            }

            setAppointments(
                Array.isArray(data) ? data : data.appointments || []
            );

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    }

    useEffect(() => {
        fetchAppointments();
    }, []);

    return (

        <div className="page-container">

            <h1>Doctor Dashboard</h1>

            <p>View patient appointments and consultation details.</p>

            {loading ? (

                <p>Loading appointments...</p>

            ) : error ? (

                <p className="error">{error}</p>

            ) : appointments.length === 0 ? (

                <p>No appointments available.</p>

            ) : (

                <div className="appointment-list">

                    {appointments.map((appointment) => (

                        <div className="appointment-card" key={appointment._id}>

                            <h3>{appointment.patientId?.name || "Patient"}</h3>

                            <p>
                                <strong>Appointment No:</strong>{" "}
                                {appointment.appointmentNo}
                            </p>

                            <p>
                                <strong>Date:</strong>{" "}
                                {String(appointment.date).slice(0, 10)}
                            </p>

                            <p>
                                <strong>Time:</strong> {appointment.timeSlot}
                            </p>

                            <p>
                                <strong>Visit Type:</strong> {appointment.visitType}
                            </p>

                            <p>
                                <strong>Status:</strong> {appointment.status}
                            </p>

                            <p>
                                <strong>Fee:</strong> ₹{appointment.fee}
                            </p>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default DoctorPanel;
