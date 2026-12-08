
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(
        () => localStorage.getItem("token")
    );

    const [role, setRole] = useState(
        () => localStorage.getItem("role")
    );

    function login(userData, jwtToken) {
        setUser(userData);
        setToken(jwtToken);
        setRole(userData.role);

        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", jwtToken);
        localStorage.setItem("role", userData.role);
    }

    function logout() {
        setUser(null);
        setToken(null);
        setRole(null);

        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
    }

    return (
        <AuthContext.Provider value={{ user, token, role, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
