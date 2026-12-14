import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import StartUp from "./components/auth/StartUp";
import LoginIn from "./components/auth/Login";
import SignUp from "./components/auth/SignUp";
import Dashboard from "./components/views/dashboard";
import Workouts from "./components/views/workouts";
import Performance from "./components/views/performance";
import Profile from "./components/views/profile";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/** Start Up  */}
                <Route path="/" element={<StartUp />} />

                <Route path="/login" element={<LoginIn />} />

                <Route path="/signup" element={<SignUp />} />

                {/** Pages */}
                <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/workouts" element={<Workouts />} />
                    <Route path="/performance" element={<Performance />} />
                    <Route path="/profile" element={<Profile />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;