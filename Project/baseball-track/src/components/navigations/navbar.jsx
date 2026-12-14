import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/authSlice";

function Navbar() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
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
                                onClick={handleLogout}
                            >
                                Logout
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </nav>
    );
}

export default Navbar;
