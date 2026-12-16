import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import Navbar from "../navigations/navbar";
import "../../style/performance.scss";

const PERFORMANCE_URL = "/api/performance";
const metrics = [
    { name: "Pitch Velocity", unit: "mph", step: "0.1", placeholder: "82.5", hint: "Fastball or pitch speed" },
    { name: "Exit Velocity", unit: "mph", step: "0.1", placeholder: "94.0", hint: "Hardest hit ball" },
    { name: "Batting Average", unit: "AVG", step: "0.001", min: "0", max: "1", placeholder: "0.325", hint: "Enter as a decimal, such as .325" },
    { name: "Fielding Percentage", unit: "%", step: "0.1", min: "0", max: "100", placeholder: "95.0", hint: "Enter a percentage from 0 to 100" },
    { name: "60-Yard Dash", unit: "sec", step: "0.01", placeholder: "7.25", hint: "Time in seconds" },
    { name: "Vertical Jump", unit: "in", step: "0.1", placeholder: "25.5", hint: "Jump height in inches" }
];

function todayKey() {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
}

function formatDate(value) {
    if (!value) return "";
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString(undefined, {
        month: "short", day: "numeric", year: "numeric"
    });
}

function formatValue(metric, value) {
    const numericValue = Number(value);
    if (metric === "Batting Average") {
        return numericValue.toFixed(3).replace(/^0/, "");
    }
    return numericValue.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function Performance() {
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    const [entries, setEntries] = useState([]);
    const [filter, setFilter] = useState("All metrics");
    const [form, setForm] = useState({ date: todayKey(), metric: metrics[0].name, value: "", notes: "" });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        let isCurrent = true;

        async function loadEntries() {
            if (!isAuthenticated) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(PERFORMANCE_URL, {
                    credentials: "include"
                });
                const data = await response.json().catch(() => ({}));
                if (!response.ok) throw new Error(data.message || "Unable to load performance data.");
                if (isCurrent) setEntries(Array.isArray(data.entries) ? data.entries : []);
            } catch (requestError) {
                if (isCurrent) setError(requestError.message || "Unable to load performance data.");
            } finally {
                if (isCurrent) setLoading(false);
            }
        }

        loadEntries();
        return () => { isCurrent = false; };
    }, [isAuthenticated]);

    const selectedMetric = metrics.find((metric) => metric.name === form.metric) || metrics[0];

    const latestByMetric = useMemo(() => {
        return metrics.map((metric) => ({
            ...metric,
            latest: entries.find((entry) => entry.metric === metric.name) || null
        }));
    }, [entries]);

    const visibleEntries = filter === "All metrics"
        ? entries
        : entries.filter((entry) => entry.metric === filter);

    const resetForm = () => {
        setForm({ date: todayKey(), metric: metrics[0].name, value: "", notes: "" });
        setEditingId(null);
    };

    const handleChange = (event) => {
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    };

    async function handleSubmit(event) {
        event.preventDefault();
        setSaving(true);
        setError("");
        setSuccess("");

        try {
            const response = await fetch(editingId ? `${PERFORMANCE_URL}/${editingId}` : PERFORMANCE_URL, {
                method: editingId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({ ...form, value: Number(form.value) })
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.message || "Unable to save this measurement.");
            if (!data.entry?._id) throw new Error("The server did not return the saved measurement.");

            setEntries((current) => {
                const updated = editingId
                    ? current.map((entry) => entry._id === editingId ? data.entry : entry)
                    : [data.entry, ...current];
                return updated.sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
            });
            setSuccess(editingId ? "Measurement updated." : "Measurement saved.");
            resetForm();
        } catch (requestError) {
            setError(requestError.message || "Unable to save this measurement.");
        } finally {
            setSaving(false);
        }
    }

    const beginEdit = (entry) => {
        setForm({ date: entry.date, metric: entry.metric, value: String(entry.value), notes: entry.notes || "" });
        setEditingId(entry._id);
        setSuccess("");
        setError("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const deleteEntry = async (entry) => {
        if (!window.confirm(`Delete this ${entry.metric} measurement?`)) return;
        setError("");
        setSuccess("");

        try {
            const response = await fetch(`${PERFORMANCE_URL}/${entry._id}`, {
                method: "DELETE",
                credentials: "include"
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.message || "Unable to delete this measurement.");
            setEntries((current) => current.filter((item) => item._id !== entry._id));
            if (editingId === entry._id) resetForm();
            setSuccess("Measurement deleted.");
        } catch (requestError) {
            setError(requestError.message || "Unable to delete this measurement.");
        }
    };

    const cancelEdit = () => {
        resetForm();
        setError("");
        setSuccess("");
    };

    return (
        <>
            <Navbar />
            <main className="container py-4 py-md-5 performance-page">
                <header className="performance-heading mb-4">
                    <div>
                        <p className="text-primary fw-semibold text-uppercase small mb-2">Player development</p>
                        <h1 className="mb-2">Performance</h1>
                        <p className="text-muted mb-0">Log measurable results and follow your progress over time.</p>
                    </div>
                    <Link to="/workouts" className="btn btn-outline-primary">View workouts</Link>
                </header>

                {!isAuthenticated ? (
                    <div className="alert alert-warning">
                        Sign in to view and save your performance data. <Link to="/login">Go to sign in</Link>.
                    </div>
                ) : (
                    <>
                        {error && <div className="alert alert-danger" role="alert">{error}</div>}
                        {success && <div className="alert alert-success" role="status">{success}</div>}

                        <section className="mb-4" aria-labelledby="latest-results-title">
                            <div className="d-flex align-items-end justify-content-between gap-3 mb-3">
                                <div>
                                    <h2 className="h4 mb-1" id="latest-results-title">Latest results</h2>
                                    <p className="text-muted small mb-0">Your most recent entry for each measurement.</p>
                                </div>
                                <span className="text-muted small">{entries.length} total {entries.length === 1 ? "entry" : "entries"}</span>
                            </div>
                            <div className="row g-3">
                                {latestByMetric.map((metric) => (
                                    <div className="col-6 col-md-4 col-xl-2" key={metric.name}>
                                        <article className="card h-100 performance-stat-card">
                                            <div className="card-body">
                                                <p className="performance-stat-label">{metric.name}</p>
                                                {metric.latest ? (
                                                    <>
                                                        <p className="performance-stat-value">
                                                            {formatValue(metric.name, metric.latest.value)}
                                                            <span>{metric.unit}</span>
                                                        </p>
                                                        <p className="performance-stat-date">{formatDate(metric.latest.date)}</p>
                                                    </>
                                                ) : (
                                                    <p className="performance-stat-empty">No result yet</p>
                                                )}
                                            </div>
                                        </article>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <div className="row g-4 align-items-start">
                            <section className="col-12 col-lg-5" aria-labelledby="measurement-form-title">
                                <div className="card shadow-sm performance-form-card">
                                    <div className="card-body p-4">
                                        <h2 className="h4 mb-1" id="measurement-form-title">
                                            {editingId ? "Edit measurement" : "Log a measurement"}
                                        </h2>
                                        <p className="text-muted small mb-4">Record a result from practice, a game, or a test day.</p>

                                        <form onSubmit={handleSubmit}>
                                            <div className="mb-3">
                                                <label className="form-label" htmlFor="performanceDate">Date</label>
                                                <input className="form-control" id="performanceDate" name="date" type="date" value={form.date} onChange={handleChange} required />
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label" htmlFor="performanceMetric">Measurement</label>
                                                <select className="form-select" id="performanceMetric" name="metric" value={form.metric} onChange={handleChange} disabled={Boolean(editingId)} required>
                                                    {metrics.map((metric) => <option key={metric.name} value={metric.name}>{metric.name}</option>)}
                                                </select>
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label" htmlFor="performanceValue">Result ({selectedMetric.unit})</label>
                                                <input
                                                    className="form-control"
                                                    id="performanceValue"
                                                    name="value"
                                                    type="number"
                                                    min={selectedMetric.min ?? "0"}
                                                    max={selectedMetric.max}
                                                    step={selectedMetric.step}
                                                    placeholder={selectedMetric.placeholder}
                                                    value={form.value}
                                                    onChange={handleChange}
                                                    required
                                                />
                                                <div className="form-text">{selectedMetric.hint}</div>
                                            </div>

                                            <div className="mb-4">
                                                <label className="form-label" htmlFor="performanceNotes">Notes <span className="text-muted fw-normal">(optional)</span></label>
                                                <textarea className="form-control" id="performanceNotes" name="notes" rows="3" maxLength={500} placeholder="Conditions, equipment, or other context" value={form.notes} onChange={handleChange} />
                                            </div>

                                            <div className="d-flex flex-wrap gap-2">
                                                <button className="btn btn-primary" type="submit" disabled={saving}>
                                                    {saving ? "Saving…" : editingId ? "Update result" : "Save result"}
                                                </button>
                                                {editingId && <button className="btn btn-outline-secondary" type="button" onClick={cancelEdit} disabled={saving}>Cancel</button>}
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </section>

                            <section className="col-12 col-lg-7" aria-labelledby="history-title">
                                <div className="performance-history-header">
                                    <div>
                                        <h2 className="h4 mb-1" id="history-title">Measurement history</h2>
                                        <p className="text-muted small mb-0">Review, edit, or remove past results.</p>
                                    </div>
                                    <select className="form-select performance-filter" aria-label="Filter measurements" value={filter} onChange={(event) => setFilter(event.target.value)}>
                                        <option>All metrics</option>
                                        {metrics.map((metric) => <option key={metric.name}>{metric.name}</option>)}
                                    </select>
                                </div>

                                {loading ? (
                                    <div className="card p-4 text-muted" role="status">Loading performance history…</div>
                                ) : visibleEntries.length === 0 ? (
                                    <div className="card p-4 performance-empty-state">
                                        <h3 className="h5">No measurements yet</h3>
                                        <p className="text-muted mb-0">Save your first result and it will appear here.</p>
                                    </div>
                                ) : (
                                    <div className="performance-history-list">
                                        {visibleEntries.map((entry) => (
                                            <article className="card performance-entry-card" key={entry._id}>
                                                <div className="d-flex flex-column flex-sm-row justify-content-between gap-3">
                                                    <div>
                                                        <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                                                            <h3 className="h5 mb-0">{entry.metric}</h3>
                                                            <span className="badge text-bg-light">{formatDate(entry.date)}</span>
                                                        </div>
                                                        <p className="performance-entry-value mb-1">
                                                            {formatValue(entry.metric, entry.value)} <span>{entry.unit}</span>
                                                        </p>
                                                        {entry.notes && <p className="text-muted small mb-0 performance-entry-notes">{entry.notes}</p>}
                                                    </div>
                                                    <div className="d-flex align-items-start gap-2">
                                                        <button className="btn btn-sm btn-outline-primary" type="button" onClick={() => beginEdit(entry)}>Edit</button>
                                                        <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => deleteEntry(entry)}>Delete</button>
                                                    </div>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                )}
                            </section>
                        </div>
                    </>
                )}
            </main>
        </>
    );
}

export default Performance;
