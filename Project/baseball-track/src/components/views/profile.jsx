import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../navigations/navbar";
import { updateUser } from "../../redux/authSlice";

function Profile() {
    const dispatch = useDispatch();
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    const currentUser = useSelector((state) => state.auth.user);

    const [profile, setProfile] = useState({ firstName: "", lastName: "", email: "" });
    const [savedProfile, setSavedProfile] = useState(null);
    const [createdAt, setCreatedAt] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
    const [passwordError, setPasswordError] = useState("");
    const [passwordSuccess, setPasswordSuccess] = useState("");
    const [changingPassword, setChangingPassword] = useState(false);

    useEffect(() => {
        let isCurrent = true;

        async function loadProfile() {
            if (!isAuthenticated) {
                setError("Please sign in to view your profile.");
                setLoading(false);
                return;
            }

            try {
                const response = await fetch("/api/profile", {
                    credentials: "include"
                });
                const data = await response.json().catch(() => ({}));

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load your profile.");
                }

                if (isCurrent) {
                    const loadedProfile = {
                        firstName: data.user.firstName || "",
                        lastName: data.user.lastName || "",
                        email: data.user.email || ""
                    };
                    setProfile(loadedProfile);
                    setSavedProfile(loadedProfile);
                    setCreatedAt(data.user.createdAt || null);
                    dispatch(updateUser({
                        ...loadedProfile,
                        name: `${loadedProfile.firstName} ${loadedProfile.lastName}`.trim()
                    }));
                }
            } catch (requestError) {
                if (isCurrent) setError(requestError.message || "Unable to load your profile.");
            } finally {
                if (isCurrent) setLoading(false);
            }
        }

        loadProfile();
        return () => { isCurrent = false; };
    }, [isAuthenticated, dispatch]);

    const handleChange = (event) => {
        setProfile((currentProfile) => ({
            ...currentProfile,
            [event.target.name]: event.target.value
        }));
    };

    const handleCancel = () => {
        setProfile(savedProfile || { firstName: "", lastName: "", email: "" });
        setIsEditing(false);
        setError("");
        setSuccess("");
    };

    async function handleSubmit(event) {
        event.preventDefault();
        setSaving(true);
        setError("");
        setSuccess("");

        try {
            const response = await fetch("/api/profile", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(profile)
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.message || "Unable to update your profile.");
            }

            const updatedProfile = {
                firstName: data.user.firstName,
                lastName: data.user.lastName,
                email: data.user.email
            };
            setProfile(updatedProfile);
            setSavedProfile(updatedProfile);
            setCreatedAt(data.user.createdAt || createdAt);
            dispatch(updateUser({
                ...updatedProfile,
                name: `${updatedProfile.firstName} ${updatedProfile.lastName}`.trim()
            }));
            setIsEditing(false);
            setSuccess("Your profile was updated.");
        } catch (requestError) {
            setError(requestError.message || "Unable to update your profile.");
        } finally {
            setSaving(false);
        }
    }

    const handlePasswordChange = (event) => {
        setPasswordForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    };

    async function handlePasswordSubmit(event) {
        event.preventDefault();
        setPasswordError("");
        setPasswordSuccess("");

        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            setPasswordError("The new passwords do not match.");
            return;
        }

        setChangingPassword(true);
        try {
            const response = await fetch("/api/profile/password", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    currentPassword: passwordForm.currentPassword,
                    newPassword: passwordForm.newPassword
                })
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.message || "Unable to change your password.");

            setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
            setPasswordSuccess(data.message || "Password changed successfully.");
        } catch (requestError) {
            setPasswordError(requestError.message || "Unable to change your password.");
        } finally {
            setChangingPassword(false);
        }
    }

    const displayName = [profile.firstName, profile.lastName].filter(Boolean).join(" ") || currentUser?.name || "Your profile";

    return (
        <>
            <Navbar />
            <main className="container py-4 py-md-5">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-8 col-xl-7">
                        <div className="mb-4">
                            <p className="text-primary fw-semibold text-uppercase small mb-2">Account</p>
                            <h1 className="mb-2">Profile</h1>
                            <p className="text-muted mb-0">Manage the personal details associated with your Baseball Track account.</p>
                        </div>

                        {error && <div className="alert alert-danger" role="alert">{error}</div>}
                        {success && <div className="alert alert-success" role="status">{success}</div>}

                        {!isAuthenticated ? (
                            <Link className="btn btn-primary" to="/login">Sign in</Link>
                        ) : loading ? (
                            <div className="card shadow-sm p-4" role="status">Loading your profile…</div>
                        ) : (
                            <>
                            <section className="card shadow-sm border-0">
                                <div className="card-body p-4 p-md-5">
                                    <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
                                        <div>
                                            <h2 className="h4 mb-1">{displayName}</h2>
                                            <p className="text-muted mb-0">{profile.email}</p>
                                        </div>
                                        {!isEditing && (
                                            <button
                                                type="button"
                                                className="btn btn-outline-primary"
                                                onClick={() => { setIsEditing(true); setSuccess(""); }}
                                            >
                                                Edit profile
                                            </button>
                                        )}
                                    </div>

                                    {createdAt && (
                                        <p className="small text-muted border-bottom pb-3 mb-4">
                                            Member since {new Date(createdAt).toLocaleDateString(undefined, {
                                                year: "numeric", month: "long", day: "numeric"
                                            })}
                                        </p>
                                    )}

                                    <form onSubmit={handleSubmit}>
                                        <div className="row g-3">
                                            <div className="col-12 col-md-6">
                                                <label className="form-label" htmlFor="profileFirstName">First name</label>
                                                <input
                                                    className="form-control"
                                                    id="profileFirstName"
                                                    name="firstName"
                                                    autoComplete="given-name"
                                                    value={profile.firstName}
                                                    onChange={handleChange}
                                                    disabled={!isEditing || saving}
                                                    required
                                                    maxLength={80}
                                                />
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <label className="form-label" htmlFor="profileLastName">Last name</label>
                                                <input
                                                    className="form-control"
                                                    id="profileLastName"
                                                    name="lastName"
                                                    autoComplete="family-name"
                                                    value={profile.lastName}
                                                    onChange={handleChange}
                                                    disabled={!isEditing || saving}
                                                    required
                                                    maxLength={80}
                                                />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label" htmlFor="profileEmail">Email address</label>
                                                <input
                                                    className="form-control"
                                                    id="profileEmail"
                                                    name="email"
                                                    type="email"
                                                    autoComplete="email"
                                                    value={profile.email}
                                                    onChange={handleChange}
                                                    disabled={!isEditing || saving}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {isEditing && (
                                            <div className="d-flex flex-wrap gap-2 mt-4">
                                                <button className="btn btn-primary" type="submit" disabled={saving}>
                                                    {saving ? "Saving…" : "Save changes"}
                                                </button>
                                                <button className="btn btn-outline-secondary" type="button" onClick={handleCancel} disabled={saving}>
                                                    Cancel
                                                </button>
                                            </div>
                                        )}
                                    </form>
                                </div>
                            </section>
                            <section className="card shadow-sm border-0 mt-4">
                                <div className="card-body p-4 p-md-5">
                                    <div className="mb-4">
                                        <h2 className="h4 mb-1">Change password</h2>
                                        <p className="text-muted mb-0">Use your current password to set a new one.</p>
                                    </div>

                                    {passwordError && <div className="alert alert-danger" role="alert">{passwordError}</div>}
                                    {passwordSuccess && <div className="alert alert-success" role="status">{passwordSuccess}</div>}

                                    <form onSubmit={handlePasswordSubmit}>
                                        <div className="mb-3">
                                            <label className="form-label" htmlFor="currentPassword">Current password</label>
                                            <input
                                                className="form-control"
                                                id="currentPassword"
                                                name="currentPassword"
                                                type="password"
                                                autoComplete="current-password"
                                                value={passwordForm.currentPassword}
                                                onChange={handlePasswordChange}
                                                disabled={changingPassword}
                                                required
                                            />
                                        </div>
                                        <div className="row g-3">
                                            <div className="col-12 col-md-6">
                                                <label className="form-label" htmlFor="newPassword">New password</label>
                                                <input
                                                    className="form-control"
                                                    id="newPassword"
                                                    name="newPassword"
                                                    type="password"
                                                    autoComplete="new-password"
                                                    minLength={8}
                                                    value={passwordForm.newPassword}
                                                    onChange={handlePasswordChange}
                                                    disabled={changingPassword}
                                                    required
                                                />
                                                <div className="form-text">At least 8 characters.</div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <label className="form-label" htmlFor="confirmPassword">Confirm new password</label>
                                                <input
                                                    className="form-control"
                                                    id="confirmPassword"
                                                    name="confirmPassword"
                                                    type="password"
                                                    autoComplete="new-password"
                                                    minLength={8}
                                                    value={passwordForm.confirmPassword}
                                                    onChange={handlePasswordChange}
                                                    disabled={changingPassword}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <button className="btn btn-primary mt-4" type="submit" disabled={changingPassword}>
                                            {changingPassword ? "Updating password…" : "Update password"}
                                        </button>
                                    </form>
                                </div>
                            </section>
                            </>
                        )}
                    </div>
                </div>
            </main>
        </>
    );
}

export default Profile;
