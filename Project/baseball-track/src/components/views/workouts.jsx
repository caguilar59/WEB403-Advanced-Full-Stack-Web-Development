import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import Navbar from "../navigations/navbar";
import Calendar from "./calendar";
import WorkoutForm from "./workoutform";
import "../../style/workouts.css";

const WORKOUTS_URL = "/api/workouts";

function Workouts() {

    
    const token = useSelector((state) => state.auth.token);

    const [selectedDate, setSelectedDate] = useState(() => {
        const today = new Date();
        return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    });
    const [showForm, setShowForm] = useState(false);
    const [workouts, setWorkouts] = useState([]);
    const [editingWorkout, setEditingWorkout] = useState(null);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // Load workouts from MongoDB
    useEffect(() => {

        const fetchWorkouts = async () => {

            if (!token) return;

            try {
                const response = await fetch(
                    WORKOUTS_URL,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json().catch(() => ({}));

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load workouts.");
                }

                setWorkouts(Array.isArray(data.workouts) ? data.workouts : []);

            } catch (error) {
                setError(error.message);
            }
        };

        fetchWorkouts();

    }, [token]);

    // Create or update a workout
    const handleSaveWorkout = async (newSession) => {

        try {
            setError("");
            setSaving(true);

            const isEditing = Boolean(editingWorkout);

            const url = isEditing
                ? `${WORKOUTS_URL}/${editingWorkout._id}`
                : WORKOUTS_URL;

            const response = await fetch(url, {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(newSession)
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.message || "Unable to save workout.");
            }

            if (!data.workout?._id) {
                throw new Error("The server did not return the saved workout.");
            }

            if (isEditing) {
                setWorkouts((previousWorkouts) =>
                    previousWorkouts.map((workout) =>
                        workout._id === editingWorkout._id
                            ? data.workout
                            : workout
                    )
                );
            } else {
                setWorkouts((previousWorkouts) => [
                    data.workout,
                    ...previousWorkouts
                ]);
            }

            setShowForm(false);
            setEditingWorkout(null);

            alert(
                isEditing
                    ? "Workout updated successfully!"
                    : "Workout saved successfully!"
            );

        } catch (error) {
            console.error("Workout save error:", error);
            setError(error.message || "Unable to save workout.");
        } finally {
            setSaving(false);
        }
    };

    // Open the form to edit a workout
    const handleEdit = (workout) => {

        setEditingWorkout(workout);
        setSelectedDate(workout.date);
        setShowForm(true);
    };

    // Delete a workout
    const handleDelete = async (workoutId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this workout?"
        );

        if (!confirmed) return;

        try {
            setError("");

            const response = await fetch(
                `${WORKOUTS_URL}/${workoutId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete workout.");
            }

            setWorkouts((previousWorkouts) =>
                previousWorkouts.filter(
                    (workout) => workout._id !== workoutId
                )
            );

            alert("Workout deleted successfully!");

        } catch (error) {
            console.error("Workout delete error:", error);
            setError(error.message || "Unable to delete workout.");
        }
    };

    // Cancel form
    const handleCancel = () => {
        setShowForm(false);
        setEditingWorkout(null);
    };

    return (
        <>
            <Navbar />

            <div className="container-fluid workouts-page mt-4">
                <h1>Workout Session</h1>
                <div className="row g-4 align-items-start">
                    <section className="col-12 col-lg-7" aria-label="Workout calendar and form">
                        <Calendar
                            selectedDate={selectedDate}
                            setSelectedDate={setSelectedDate}
                            workouts={workouts}
                        />

                        {selectedDate && !showForm && (
                            <button
                                className="btn btn-primary mt-3"
                                onClick={() => {
                                    setEditingWorkout(null);
                                    setShowForm(true);
                                }}
                            >
                                Create Workout Session
                            </button>
                        )}

                        {showForm && (
                            <WorkoutForm
                                selectedDate={selectedDate}
                                onSave={handleSaveWorkout}
                                onCancel={handleCancel}
                                initialWorkout={editingWorkout}
                                saving={saving}
                            />
                        )}

                        {error && (
                            <div className="alert alert-danger mt-3" role="alert">
                                {error}
                            </div>
                        )}
                    </section>

                    <aside className="col-12 col-lg-5" aria-label="Workout history">
                        <div className="workout-history-panel">
                            <div className="workout-history-heading">
                                <h2 className="h4 mb-1">My Workout History</h2>
                                <span className="badge text-bg-secondary">
                                    {workouts.length} {workouts.length === 1 ? "workout" : "workouts"}
                                </span>
                            </div>

                            <div className="workout-history-scroll">
                                {workouts.length === 0 ? (
                                    <p className="text-muted mb-0">No workouts saved yet.</p>
                                ) : (
                                    workouts.map((workout) => (
                                        <div className="card workout-history-card" key={workout._id}>
                                            <div className="d-flex justify-content-between align-items-start gap-2">
                                                <h3 className="h5 mb-2">{workout.title}</h3>
                                                <span className="badge text-bg-light">{workout.type}</span>
                                            </div>
                                            <p className="workout-history-details">
                                                <strong>Date:</strong> {workout.date}<br />
                                                <strong>Duration:</strong> {workout.duration} minutes
                                            </p>
                                            {workout.notes && (
                                                <p className="workout-history-notes">{workout.notes}</p>
                                            )}
                                            <div className="d-flex gap-2">
                                                <button
                                                    className="btn btn-sm btn-warning"
                                                    onClick={() => handleEdit(workout)}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => handleDelete(workout._id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}

export default Workouts;
