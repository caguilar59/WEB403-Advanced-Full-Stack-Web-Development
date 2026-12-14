import React from "react";
import { useNavigate } from "react-router-dom";

function StartUp() {

    const navigate = useNavigate();

    return (
        <div className="container mt-5">

            <div className="card shadow p-4 mx-auto text-center"
                style={{ maxWidth: "600px" }}>

                {/* LOGO / TITLE */}
                <h1 className="mb-3">
                    Baseball Track
                </h1>

                {/* WELCOME */}
                <h3 className="mb-3">
                    Welcome to Baseball Track!
                </h3>

                <p className="text-muted mb-4">
                    Track your training, monitor your
                    performance, and improve your game.
                </p>

                {/* LOGIN BUTTON */}
                <button
                    className="btn btn-primary w-100 mb-3"
                    onClick={() => navigate("/login")}
                >
                    Sign In
                </button>

                {/* SIGNUP BUTTON */}
                <button
                    className="btn btn-outline-primary w-100"
                    onClick={() => navigate("/signup")}
                >
                    Create Account
                </button>

            </div>

        </div>
    );
}

export default StartUp;