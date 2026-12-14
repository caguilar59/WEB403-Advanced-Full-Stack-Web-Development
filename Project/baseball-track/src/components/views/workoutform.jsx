import React, { useEffect, useState } from "react";

function WorkoutForm({
    selectedDate,
    onSave,
    onCancel,
    initialWorkout,
    saving = false
}) {

    const [workout, setWorkout] = useState({
        title: "",
        type: "",
        duration: "",
        notes: ""
    });

    // Load existing workout information when editing
    useEffect(() => {
        if (initialWorkout) {
            setWorkout({
                title: initialWorkout.title,
                type: initialWorkout.type,
                duration: initialWorkout.duration,
                notes: initialWorkout.notes || ""
            });
        } else {
            setWorkout({
                title: "",
                type: "",
                duration: "",
                notes: ""
            });
        }
    }, [initialWorkout]);

    const handleChange = (event) => {
        setWorkout({
            ...workout,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        onSave({
            date: selectedDate,
            ...workout
        });
    };

    return (
        <div className="workout-form card mt-4 p-4">

            <h3>
                {initialWorkout ? "Edit Workout Session" : "Create Workout Session"}
            </h3>

            <p>Workout Date: {selectedDate}</p>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label className="form-label">Workout Name</label>

                    <input
                        type="text"
                        className="form-control"
                        name="title"
                        value={workout.title}
                        onChange={handleChange}
                        placeholder="Example: Pitching Practice"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Workout Type</label>

                    <select
                        className="form-select"
                        name="type"
                        value={workout.type}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select workout type</option>
                        <option value="Pitching">Pitching</option>
                        <option value="Hitting">Hitting</option>
                        <option value="Fielding">Fielding</option>
                        <option value="Strength Training">Strength Training</option>
                        <option value="Conditioning">Conditioning</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label">
                        Duration (minutes)
                    </label>

                    <input
                        type="number"
                        className="form-control"
                        name="duration"
                        value={workout.duration}
                        onChange={handleChange}
                        min="1"
                        placeholder="60"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Workout Notes</label>

                    <textarea
                        className="form-control"
                        name="notes"
                        value={workout.notes}
                        onChange={handleChange}
                        placeholder="Describe your workout..."
                        rows="3"
                    />
                </div>

                <button type="submit" className="btn btn-success me-2" disabled={saving}>
                    {saving ? "Saving…" : initialWorkout ? "Update Workout" : "Save Workout"}
                </button>

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onCancel}
                    disabled={saving}
                >
                    Cancel
                </button>

            </form>
        </div>
    );
}

export default WorkoutForm;
