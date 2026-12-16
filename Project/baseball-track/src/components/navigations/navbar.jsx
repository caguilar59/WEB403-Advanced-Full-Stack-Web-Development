import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/authSlice";

function Navbar() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    const [loggingOut, setLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");

    const handleLogout = async () => {
        setLogoutError("");
        if (!isAuthenticated) {
            dispatch(logout());
            navigate("/login");
            return;
        }

        setLoggingOut(true);
        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "include"
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                if (response.status === 401) {
                    dispatch(logout());
                    navigate("/login");
                    return;
                }
                throw new Error(data.message || "Unable to sign out securely. Please try again.");
            }

            dispatch(logout());
            navigate("/login");
        } catch (error) {
            setLogoutError(error.message || "Unable to sign out securely. Please try again.");
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">

                {/* Navbar Brand */}
                <Link className="navbar-brand" to="/dashboard">
                    Baseball Track
                </Link>

                {/* Mobile Menu Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#navbarMenu"
                    aria-controls="navbarMenu"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation Drawer */}
                <div
                    className="offcanvas offcanvas-end text-bg-dark"
                    tabIndex="-1"
                    id="navbarMenu"
                    aria-labelledby="navbarMenuLabel"
                >

                    <div className="offcanvas-header">

                        <h5
                            className="offcanvas-title"
                            id="navbarMenuLabel"
                        >
                            Baseball Track Menu
                        </h5>

                        <button
                            type="button"
                            className="btn-close btn-close-white"
                            data-bs-dismiss="offcanvas"
                            aria-label="Close"
                        ></button>

                    </div>

                    <div className="offcanvas-body">

                        {logoutError && (
                            <div className="alert alert-danger" role="alert">
                                {logoutError}
                            </div>
                        )}

                        <div className="navbar-nav">

                            <Link className="nav-link" to="/dashboard">
                                Dashboard
                            </Link>

                            <Link className="nav-link" to="/workouts">
                                Workouts
                            </Link>

                            <Link className="nav-link" to="/performance">
                                Performance
                            </Link>

                            <Link className="nav-link" to="/profile">
                                Profile
                            </Link>

                            <button
                                className="nav-link btn btn-danger "
                                type="button"
                                onClick={handleLogout}
                                disabled={loggingOut}
                            >
                                {loggingOut ? "Signing out…" : "Logout"}
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </nav>
    );
}

export default Navbar;
