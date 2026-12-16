import React, { useEffect } from "react";
import "./App.scss";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import StartUp from "./components/auth/StartUp";
import LoginIn from "./components/auth/Login";
import SignUp from "./components/auth/SignUp";
import Dashboard from "./components/views/dashboard";
import Workouts from "./components/views/workouts";
import Performance from "./components/views/performance";
import Profile from "./components/views/profile";
import { authChecked, login } from "./redux/authSlice";

function RequireAuth({ children }) {
    const { isAuthenticated, isReady } = useSelector((state) => state.auth);

    if (!isReady) {
        return <main className="container py-5 text-center" role="status">Checking your session…</main>;
    }

    return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        let isCurrent = true;

        fetch("/api/auth/me", { credentials: "include" })
            .then(async (response) => {
                const data = await response.json().catch(() => ({}));
                if (!isCurrent) return;
                if (response.ok && data.user) dispatch(login({ user: data.user }));
                else dispatch(authChecked());
            })
            .catch(() => {
                if (isCurrent) dispatch(authChecked());
            });

        return () => { isCurrent = false; };
    }, [dispatch]);

    return (
        <BrowserRouter>
            <Routes>
                {/** Start Up  */}
                <Route path="/" element={<StartUp />} />

                <Route path="/login" element={<LoginIn />} />

                <Route path="/signup" element={<SignUp />} />

                {/** Pages */}
                <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
                <Route path="/workouts" element={<RequireAuth><Workouts /></RequireAuth>} />
                <Route path="/performance" element={<RequireAuth><Performance /></RequireAuth>} />
                <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
