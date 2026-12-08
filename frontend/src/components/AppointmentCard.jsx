
function AppointmentCard({
    appointmentNo,
    doctorName,
    date,
    timeSlot,
    visitType,
    status,
    fee,
    onCancel
}) {

    // Colour map for appointment status
    const statusColors = {
        "booked": "blue",
        "checked-in": "teal",
        "in-consultation": "orange",
        "completed": "green",
        "cancelled": "grey"
    };

    // Format date as DD/MM/YYYY
    function formatDate(dateValue) {

        const datePart = String(dateValue).slice(0, 10);

        const [year, month, day] = datePart.split("-");

        return `${day}/${month}/${year}`;
    }

    return (
        <div className="appointment-card">

            <div className="card-header">

                <h3>{doctorName}</h3>

                <span className={`status-badge ${statusColors[status] || "grey"}`}>
                    {status}
                </span>

            </div>

            <p>
                <strong>Appointment No:</strong> {appointmentNo}
            </p>

            <p>
                <strong>Date:</strong> {formatDate(date)}
            </p>

            <p>
                <strong>Time Slot:</strong> {timeSlot}
            </p>

            <p>
                <strong>Visit Type:</strong> {visitType}

                {visitType === "video" && (
                    <span className="video-tag">VIDEO</span>
                )}
            </p>

            <p>
                <strong>Fee:</strong> ₹{fee}
            </p>

            {status === "booked" && (
                <button
                    className="cancel-btn"
                    onClick={() => onCancel(appointmentNo)}
                >
                    Cancel
                </button>
            )}

        </div>
    );
}

export default AppointmentCard;
