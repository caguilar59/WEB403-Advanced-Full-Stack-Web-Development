import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import Navbar from "../navigations/navbar";
import "../../style/dashboard.scss";

function dateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatDate(value) {
    if (!value) return "No sessions yet";
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString(undefined, {
        month: "short", day: "numeric"
    });
}

function Dashboard() {
    const user = useSelector((state) => state.auth.user);
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    const [workouts, setWorkouts] = useState([]);
    const [performanceEntries, setPerformanceEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        let isCurrent = true;

        async function loadDashboardData() {
            if (!isAuthenticated) {
                setWorkouts([]);
                setPerformanceEntries([]);
                setLoading(false);
                return;
            }

            setLoading(true);
            setLoadError("");
            try {
                const [workoutResponse, performanceResponse] = await Promise.all([
                    fetch("/api/workouts", { credentials: "include" }),
                    fetch("/api/performance", { credentials: "include" })
                ]);
                const [workoutData, performanceData] = await Promise.all([
                    workoutResponse.json().catch(() => ({})),
                    performanceResponse.json().catch(() => ({}))
                ]);

                if (!workoutResponse.ok) throw new Error(workoutData.message || "Unable to load workouts.");
                if (!performanceResponse.ok) throw new Error(performanceData.message || "Unable to load performance data.");

                if (isCurrent) {
                    setWorkouts(Array.isArray(workoutData.workouts) ? workoutData.workouts : []);
                    setPerformanceEntries(Array.isArray(performanceData.entries) ? performanceData.entries : []);
                }
            } catch (error) {
                if (isCurrent) setLoadError(error.message || "Unable to load your dashboard.");
            } finally {
                if (isCurrent) setLoading(false);
            }
        }

        loadDashboardData();
        return () => { isCurrent = false; };
    }, [isAuthenticated]);

    const firstName = user?.firstName || user?.name?.split(" ")[0] || "Player";
    const today = new Date();
    const thisWeekStart = new Date(today);
    thisWeekStart.setDate(today.getDate() - today.getDay());
    const thisWeekStartKey = dateKey(thisWeekStart);
    const todayKey = dateKey(today);

    const stats = useMemo(() => {
        const thisWeekCount = workouts.filter((workout) => workout.date >= thisWeekStartKey && workout.date <= todayKey).length;
        const totalMinutes = workouts.reduce((total, workout) => total + (Number(workout.duration) || 0), 0);
        const mostRecentWorkout = workouts[0]?.date;
        return { thisWeekCount, totalMinutes, mostRecentWorkout };
    }, [workouts, thisWeekStartKey, todayKey]);

    const latestPerformance = useMemo(() => {
        const seen = new Set();
        return performanceEntries.filter((entry) => {
            if (seen.has(entry.metric)) return false;
            seen.add(entry.metric);
            return true;
        }).slice(0, 4);
    }, [performanceEntries]);

    return (
        <>
            <Navbar />
            <main className="container py-4 py-lg-5 dashboard-page">
                <section className="dashboard-hero">
                    <div className="dashboard-hero-content">
                        <p className="dashboard-eyebrow">YOUR PLAYER HUB</p>
                        <h1>Welcome back, {firstName}.</h1>
                        <p className="dashboard-hero-copy">Build consistency, track your training, and see your progress one session at a time.</p>
                        <div className="d-flex flex-wrap gap-2 mt-4">
                            <Link className="btn btn-light dashboard-primary-action" to="/workouts">
                                <i className="bi bi-plus-lg me-2" aria-hidden="true" />Log a workout
                            </Link>
                            <Link className="btn btn-outline-light" to="/performance">
                                View performance <i className="bi bi-arrow-up-right ms-2" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                    <div className="dashboard-hero-mark" aria-hidden="true">
                        <i className="bi bi-baseball" />
                    </div>
                    <div className="dashboard-today">
                        <span>TODAY</span>
                        <strong>{today.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}</strong>
                    </div>
                </section>

                {loadError && <div className="alert alert-warning mt-4" role="alert">{loadError}</div>}

                <section className="dashboard-stats row g-3 mt-2" aria-label="Training summary">
                    <div className="col-6 col-xl-3">
                        <article className="dashboard-stat-card">
                            <span className="dashboard-stat-icon stat-blue"><i className="bi bi-calendar2-check" aria-hidden="true" /></span>
                            <div><p>Total workouts</p><strong>{loading ? "—" : workouts.length}</strong></div>
                        </article>
                    </div>
                    <div className="col-6 col-xl-3">
                        <article className="dashboard-stat-card">
                            <span className="dashboard-stat-icon stat-green"><i className="bi bi-stopwatch" aria-hidden="true" /></span>
                            <div><p>Training minutes</p><strong>{loading ? "—" : stats.totalMinutes.toLocaleString()}</strong></div>
                        </article>
                    </div>
                    <div className="col-6 col-xl-3">
                        <article className="dashboard-stat-card">
                            <span className="dashboard-stat-icon stat-orange"><i className="bi bi-activity" aria-hidden="true" /></span>
                            <div><p>Performance logs</p><strong>{loading ? "—" : performanceEntries.length}</strong></div>
                        </article>
                    </div>
                    <div className="col-6 col-xl-3">
                        <article className="dashboard-stat-card">
                            <span className="dashboard-stat-icon stat-purple"><i className="bi bi-lightning-charge" aria-hidden="true" /></span>
                            <div><p>Workouts this week</p><strong>{loading ? "—" : stats.thisWeekCount}</strong></div>
                        </article>
                    </div>
                </section>

                <div className="row g-4 mt-1">
                    <section className="col-12 col-lg-7" aria-labelledby="recent-workouts-title">
                        <div className="dashboard-panel h-100">
                            <div className="dashboard-panel-heading">
                                <div>
                                    <h2 id="recent-workouts-title">Recent workouts</h2>
                                    <p>Your latest training sessions</p>
                                </div>
                                <Link to="/workouts">All workouts <i className="bi bi-arrow-right ms-1" aria-hidden="true" /></Link>
                            </div>
                            {loading ? (
                                <p className="text-muted mb-0">Loading workouts…</p>
                            ) : workouts.length === 0 ? (
                                <div className="dashboard-empty">
                                    <i className="bi bi-calendar-plus" aria-hidden="true" />
                                    <h3>Start your training log</h3>
                                    <p>Your workout history will show up here.</p>
                                    <Link className="btn btn-sm btn-primary" to="/workouts">Create a workout</Link>
                                </div>
                            ) : (
                                <div className="dashboard-workout-list">
                                    {workouts.slice(0, 5).map((workout) => (
                                        <article className="dashboard-workout-row" key={workout._id}>
                                            <span className="dashboard-workout-icon"><i className="bi bi-baseball" aria-hidden="true" /></span>
                                            <div className="dashboard-workout-info">
                                                <strong>{workout.title}</strong>
                                                <span>{workout.type} · {workout.duration} min</span>
                                            </div>
                                            <time dateTime={workout.date}>{formatDate(workout.date)}</time>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>

                    <section className="col-12 col-lg-5" aria-labelledby="performance-snapshot-title">
                        <div className="dashboard-panel h-100">
                            <div className="dashboard-panel-heading">
                                <div>
                                    <h2 id="performance-snapshot-title">Performance snapshot</h2>
                                    <p>Most recent measurements</p>
                                </div>
                                <Link to="/performance" aria-label="View all performance data"><i className="bi bi-arrow-up-right" aria-hidden="true" /></Link>
                            </div>
                            {loading ? (
                                <p className="text-muted mb-0">Loading measurements…</p>
                            ) : latestPerformance.length === 0 ? (
                                <div className="dashboard-empty dashboard-empty-compact">
                                    <i className="bi bi-graph-up-arrow" aria-hidden="true" />
                                    <h3>No measurements yet</h3>
                                    <p>Log a result to start seeing your progress.</p>
                                    <Link className="btn btn-sm btn-outline-primary" to="/performance">Add a result</Link>
                                </div>
                            ) : (
                                <div className="dashboard-performance-list">
                                    {latestPerformance.map((entry) => (
                                        <article className="dashboard-performance-row" key={entry._id}>
                                            <div><strong>{entry.metric}</strong><span>{formatDate(entry.date)}</span></div>
                                            <p>{entry.metric === "Batting Average" ? Number(entry.value).toFixed(3).replace(/^0/, "") : Number(entry.value).toLocaleString(undefined, { maximumFractionDigits: 2 })}<small>{entry.unit}</small></p>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                <section className="dashboard-bottom-link mt-4">
                    <div>
                        <span className="dashboard-profile-icon"><i className="bi bi-person-circle" aria-hidden="true" /></span>
                        <div><strong>Keep your player details up to date</strong><p className="mb-0">Manage your account information from your profile.</p></div>
                    </div>
                    <Link className="btn btn-outline-secondary" to="/profile">View profile <i className="bi bi-arrow-right ms-1" aria-hidden="true" /></Link>
                </section>
            </main>
        </>
    );
}

export default Dashboard;
