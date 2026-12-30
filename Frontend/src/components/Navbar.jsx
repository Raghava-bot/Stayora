import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import API_BASE_URL from "../api/api";

function Navbar({ currentUser, setCurrentUser }) {
    const navigate = useNavigate();
    const { showToast } = useToast();

    const [loggingOut, setLoggingOut] = useState(false);

    const isAdmin =
        currentUser?.role?.toLowerCase() === "admin";

    const handleLogout = async () => {
        if (loggingOut) return;

        try {
            setLoggingOut(true);

            const response = await fetch(
                `${API_BASE_URL}/logout`,
                {
                    method: "GET",
                    credentials: "include",
                    headers: {
                        Accept: "application/json"
                    }
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Logout failed"
                );
            }

            setCurrentUser(null);

            showToast(
                result.message || "Logged out successfully!",
                "success"
            );

            navigate("/login");

        } catch (error) {
            showToast(error.message, "error");

        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <nav className="navbar">

            <Link to="/" className="navbar-brand">
                Stayora
            </Link>

            <div className="navbar-links">

                <Link to="/">
                    Home
                </Link>

                <Link to="/listings">
                    Listings
                </Link>

                {isAdmin && (
                    <>
                        <Link to="/admin/tourist-places">
                            Manage Tourist Places
                        </Link>

                        <Link to="/admin/tourist-places/new">
                            Add Tourist Place
                        </Link>
                    </>
                )}

                {currentUser ? (
                    <>
                        <span className="navbar-user">
                            Welcome, {currentUser.username}
                        </span>

                        <button
                            onClick={handleLogout}
                            disabled={loggingOut}
                        >
                            {loggingOut
                                ? "Logging out..."
                                : "Logout"}
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">
                            Login
                        </Link>

                        <Link to="/signup">
                            Signup
                        </Link>
                    </>
                )}

            </div>
        </nav>
    );
}

export default Navbar;