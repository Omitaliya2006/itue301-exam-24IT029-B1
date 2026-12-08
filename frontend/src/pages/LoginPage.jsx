
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(e) {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            // Save user and JWT in global authentication state
            login(data.user, data.token);

            // Redirect according to user role
            if (data.user.role === "doctor") {
                navigate("/doctor");
            } else {
                navigate("/book");
            }

        } catch (err) {

            setError(err.message || "Something went wrong");

        } finally {

            setLoading(false);

        }
    }

    return (

        <div className="login-container">

            <form className="login-form" onSubmit={handleLogin}>

                <h1>MediSlot</h1>

                <p>Clinic Appointment Booking System</p>

                <h2>Login to your account</h2>

                <label>Email Address</label>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {error && (
                    <p className="error">{error}</p>
                )}

                <button type="submit" disabled={loading}>

                    {loading ? "Logging in..." : "Login"}

                </button>

            </form>

        </div>

    );
}

export default LoginPage;
