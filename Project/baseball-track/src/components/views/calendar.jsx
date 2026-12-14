import React, { useEffect, useMemo, useState } from "react";
import "../../style/calendar.css"

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function dateKey(year, month, day) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseDateKey(value) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
}

function Calendar({ selectedDate, setSelectedDate, workouts = [] }) {
    const [visibleMonth, setVisibleMonth] = useState(() => {
        return selectedDate ? parseDateKey(selectedDate) : new Date();
    });

    useEffect(() => {
        if (selectedDate) setVisibleMonth(parseDateKey(selectedDate));
    }, [selectedDate]);

    const workoutCounts = useMemo(() => {
        return workouts.reduce((counts, workout) => {
            if (workout.date) counts[workout.date] = (counts[workout.date] || 0) + 1;
            return counts;
        }, {});
    }, [workouts]);

    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const leadingDays = new Date(year, month, 1).getDay();
    const cells = [
        ...Array(leadingDays).fill(null),
        ...Array.from({ length: daysInMonth }, (_, index) => index + 1)
    ];

    while (cells.length % 7 !== 0) cells.push(null);

    const monthLabel = visibleMonth.toLocaleDateString(undefined, {
        month: "long",
        year: "numeric"
    });
    const selectedLabel = selectedDate
        ? parseDateKey(selectedDate).toLocaleDateString(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        })
        : "Choose a date";

    const changeMonth = (amount) => {
        setVisibleMonth(new Date(year, month + amount, 1));
    };

    return (
        <section className="workout-calendar card mt-4" aria-label="Workout calendar">
            <div className="workout-calendar-header">
                <div>
                    <h2 className="h4 mb-1">Workout calendar</h2>
                    <p className="text-muted mb-0">{selectedLabel}</p>
                </div>
                <div className="workout-calendar-month-controls">
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        aria-label="Previous month"
                        onClick={() => changeMonth(-1)}
                    >
                        ‹
                    </button>
                    <h3 className="h5 mb-0" aria-live="polite">{monthLabel}</h3>
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        aria-label="Next month"
                        onClick={() => changeMonth(1)}
                    >
                        ›
                    </button>
                </div>
            </div>

            <div className="workout-calendar-grid" role="grid" aria-label={monthLabel}>
                {weekdays.map((weekday) => (
                    <div className="workout-calendar-weekday" role="columnheader" key={weekday}>
                        {weekday}
                    </div>
                ))}

                {cells.map((day, index) => {
                    if (!day) {
                        return <div className="workout-calendar-empty" role="gridcell" key={`empty-${index}`} />;
                    }

                    const value = dateKey(year, month, day);
                    const count = workoutCounts[value] || 0;
                    const isSelected = value === selectedDate;
                    const label = new Date(year, month, day).toLocaleDateString(undefined, {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    });

                    return (
                        <button
                            type="button"
                            role="gridcell"
                            key={value}
                            className={`workout-calendar-day${isSelected ? " is-selected" : ""}${count ? " has-workouts" : ""}`}
                            aria-pressed={isSelected}
                            aria-label={`${label}${count ? `, ${count} ${count === 1 ? "workout" : "workouts"}` : ", no workouts"}`}
                            onClick={() => setSelectedDate(value)}
                        >
                            <span className="workout-calendar-day-number">{day}</span>
                            {count > 0 && (
                                <span className="workout-calendar-count">
                                    {count} {count === 1 ? "workout" : "workouts"}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            <p className="workout-calendar-legend mb-0">
                <span className="workout-calendar-legend-dot" aria-hidden="true" />
                Dates with workouts show the number saved.
            </p>
        </section>
    );
}

export default Calendar;
