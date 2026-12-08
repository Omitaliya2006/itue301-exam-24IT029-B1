
const API_URL = import.meta.env.VITE_API_URL;

async function apiRequest(endpoint, options = {}) {

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "API request failed");
    }

    return data;
}

export const getDoctors = () => {
    return apiRequest("/doctors");
};

export const getMyAppointments = () => {
    return apiRequest("/appointments/my");
};

export const createAppointment = (appointmentData) => {
    return apiRequest("/appointments", {
        method: "POST",
        body: JSON.stringify(appointmentData)
    });
};

export const cancelAppointment = (appointmentNo) => {
    return apiRequest(`/appointments/${appointmentNo}/cancel`, {
        method: "PATCH"
    });
};

export const getDoctorAppointments = () => {
    return apiRequest("/appointments/doctor");
};
