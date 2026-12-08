
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

const DoctorPanel = lazy(() => import("./pages/DoctorPanel"));

function App() {
    return (
        <>
            <NavBar />

            <Suspense
                fallback={
                    <div className="page-container">
                        <h2>Loading doctor tools...</h2>
                    </div>
                }
            >
                <Routes>
                    <Route path="/" element={<LoginPage />} />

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

                    <Route element={<ProtectedRoute requiredRole="doctor" />}>
                        <Route
                            path="/doctor"
                            element={<DoctorPanel />}
                        />
                    </Route>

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
