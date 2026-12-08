
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentCard from "../components/AppointmentCard";
import { useAuth } from "../context/AuthContext";

function MyAppointmentsPage() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [visitFilter, setVisitFilter] = useState("All");

    const { logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchAppointments() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/appointments/my`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

                if (response.status === 401) {
                    logout();
                    navigate("/", { replace: true });
                    return;
                }

                const data = await response.json();

                if (!response.ok) {
                    throw new Error("Unable to load your appointments. Please try again.");
                }

                setAppointments(
                    Array.isArray(data) ? data : data.appointments || []
                );

            } catch (err) {
                setError("Unable to load your appointments. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        fetchAppointments();
    }, [logout, navigate]);

    async function handleCancel(appointmentNo) {
        const appointment = appointments.find(
            item => item.appointmentNo === appointmentNo
        );

        if (!appointment) return;

        if (!window.confirm("Are you sure you want to cancel this appointment?")) {
            return;
        }

        try {
            setError("");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/appointments/${appointment._id}/cancel`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            if (response.status === 401) {
                logout();
                navigate("/", { replace: true });
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Cancellation failed.");
            }

            const updatedAppointment = data.appointment || data;

            setAppointments(previousAppointments =>
                previousAppointments.map(item =>
                    item._id === appointment._id
                        ? updatedAppointment
                        : item
                )
            );

        } catch (err) {
            setError(err.message || "Cancellation failed.");
        }
    }

    const filteredAppointments = appointments.filter(appointment =>
        (statusFilter === "All" || appointment.status === statusFilter) &&
        (visitFilter === "All" || appointment.visitType === visitFilter)
    );

    return (
        <div className="page-container">
            <h1>My Appointments</h1>
            <p>View and manage your clinic appointments.</p>

            <div className="filters">
                <div>
                    <label>Filter by Status</label>
                    <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="booked">Booked</option>
                        <option value="checked-in">Checked-in</option>
                        <option value="in-consultation">In Consultation</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>

                <div>
                    <label>Filter by Visit Type</label>
                    <select
                        value={visitFilter}
                        onChange={e => setVisitFilter(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="in-person">In-Person</option>
                        <option value="video">Video</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <p>Loading appointments...</p>
            ) : error ? (
                <p className="error">{error}</p>
            ) : filteredAppointments.length === 0 ? (
                <p>No appointments found.</p>
            ) : (
                <div className="appointment-list">
                    {filteredAppointments.map(appointment => (
                        <AppointmentCard
                            key={appointment._id}
                            appointmentNo={appointment.appointmentNo}
                            doctorName={
                                appointment.doctorName ||
                                appointment.doctorId?.name ||
                                "Doctor"
                            }
                            date={appointment.date}
                            timeSlot={appointment.timeSlot}
                            visitType={appointment.visitType}
                            status={appointment.status}
                            fee={appointment.fee}
                            onCancel={handleCancel}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyAppointmentsPage;
