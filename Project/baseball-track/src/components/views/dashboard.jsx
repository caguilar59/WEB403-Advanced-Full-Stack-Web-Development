import React from "react";
import { useSelector } from "react-redux";
import Navbar from "../navigations/navbar";
import { Link, } from "react-router-dom";

function Dashboard() {

    const user = useSelector(
        (state) => state.auth.user
    );

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <h1>Baseball Track</h1>

                <h3>
                    Welcome, {user?.name || "Player"}!
                </h3>

                <p>
                    Track your baseball training and monitor
                    your progress throughout the season.
                </p>

                <div className="row mt-4">

                    <div className="col-md-4 mb-3">
                        <div className="card p-3">
                            <h5>My Workouts</h5>
                            <p>Track your training sessions.</p>
                            <Link to= "/workouts"> 
                                Click to Start
                            </Link>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div className="card p-3">
                            <h5>My Performance</h5>
                            <p>Monitor your baseball progress.</p>
                            <Link to= "/performance"> 
                                Click to View
                            </Link>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div className="card p-3">
                            <h5>My Profile</h5>
                            <p>View your player information.</p>
                            <Link to= "/profile"> 
                                Click to View
                            </Link>
                        </div>
                    </div>

                </div>

            </div>
        </>
    );
}

export default Dashboard;
