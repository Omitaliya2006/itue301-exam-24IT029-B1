
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ requiredRole }) {

    const { token, role } = useAuth();

    // Check whether user is logged in
    if (!token) {
        return <Navigate to="/" replace />;
    }

    // Check user role if required
    if (requiredRole && role !== requiredRole) {
        return <Navigate to="/my-appointments" replace />;
    }

    // Allow access to the requested page
    return <Outlet />;
}

export default ProtectedRoute;
