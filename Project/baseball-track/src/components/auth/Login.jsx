import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../redux/authSlice";
import "../../style/startup.scss";

function LoginIn() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSubmitting(true);
        const form = new FormData(event.currentTarget);
        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Object.fromEntries(form.entries())),
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.message || "Could not sign in.");
            dispatch(login(result));
            navigate("/dashboard");
        } catch (requestError) {
            setError(requestError.message || "Could not reach the server.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="startup-page">
            <div className="card auth-card shadow p-4 p-md-5">

                {/* LOGIN */}
                <form className="form" onSubmit={handleSubmit}>

                    {error && <div className="alert alert-danger" role="alert">{error}</div>}

                    <h2 className="mb-4 text-center">Sign In</h2>

                    {/* EMAIL */}
                    <label className="form-label">
                        Email
                    </label>

                    <input
                        className="form-control mb-3"
                        id="fieldServerEmail"
                        type="email"
                        name="email"
                        required
                        placeholder="Enter your email"
                    />

                    {/* PASSWORD */}
                    <label className="form-label">
                        Password
                    </label>

                    <input
                        className="form-control mb-4"
                        type="password"
                        name="password"
                        required
                        placeholder="Enter your password"
                    />

                    {/* LOGIN BUTTON */}
                    <button
                        className="btn btn-primary w-100"
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting ? "Signing in…" : "Sign In"}
                    </button>

                </form>

                {/* BACK BUTTON */}
                <button
                    className="btn btn-outline-secondary w-100 mt-3"
                    type="button"
                    onClick={() => navigate("/")}
                >
                    Back
                </button>

            </div>

        </main>
    );
}

export default LoginIn;
