
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

// Lazy load Doctor Dashboard
const DoctorPanel = lazy(() => import("./pages/DoctorPanel"));

function App() {
    return (
        <>
            <NavBar />

            <Suspense
                fallback={
                    <h2 className="loading">
                        Loading Doctor Dashboard...
                    </h2>
                }
            >
                <Routes>

                    {/* Public Route */}
                    <Route path="/" element={<LoginPage />} />

                    {/* Protected Patient Routes */}
                    <Route element={<ProtectedRoute />}>
                        <Route
                            path="/book"
                            element={<BookAppointmentPage />}
                        />

                        <Route
                            path="/my-appointments"
                            element={<MyAppointmentsPage />}
                        />
                    </Route>

                    {/* Doctor Only Route */}
                    <Route element={<ProtectedRoute requiredRole="doctor" />}>
                        <Route
                            path="/doctor"
                            element={<DoctorPanel />}
                        />
                    </Route>

                    {/* 404 Route */}
                    <Route
                        path="*"
                        element={<h2>404 - Page Not Found</h2>}
                    />

                </Routes>
            </Suspense>
        </>
    );
}

export default App;
