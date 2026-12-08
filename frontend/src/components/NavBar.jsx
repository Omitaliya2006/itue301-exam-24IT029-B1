
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {

    const { user, role, token, logout } = useAuth();

    return (
        <nav className="navbar">

            <Link to="/" className="logo">
                MediSlot
            </Link>

            <div className="nav-links">

                {token && role === "patient" && (
                    <>
                        <Link to="/book">Book Appointment</Link>

                        <Link to="/my-appointments">
                            My Appointments
                        </Link>
                    </>
                )}

                {token && role === "doctor" && (
                    <Link to="/doctor">
                        Doctor Panel
                    </Link>
                )}

                {token ? (
                    <>
                        <span className="welcome">
                            Hi, {user?.name}
                        </span>

                        <button
                            onClick={logout}
                            className="logout-btn"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/">Login</Link>
                )}

            </div>

        </nav>
    );
}

export default NavBar;
