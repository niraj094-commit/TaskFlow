
import { useState, useEffect } from "react";
import { getProfile, updateProfile } from "../services/api";
import Navbar from "../components/Navbar";
import "./Profile.css";

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        async function fetchProfile() {
            try {
                const data = await getProfile();

                setUser(data.user);
                setName(data.user.name);
                setEmail(data.user.email);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

    function handleEditClick() {
        setName(user.name);
        setEmail(user.email);
        setIsEditing(true);
    }

    function handleCancel() {
        setName(user.name);
        setEmail(user.email);
        setIsEditing(false);
    }

    async function handleSave(e) {
        e.preventDefault();

        try {
            const data = await updateProfile({
                name,
                email
            });

            setUser(data.user);
            setName(data.user.name);
            setEmail(data.user.email);
            setIsEditing(false);

            alert("Profile updated successfully!");

        } catch (error) {
            alert(error.message);
        }
    }

    if (loading) {
        return <h2>Loading Profile...</h2>;
    }

    if (error) {
        return <h2>Error: {error}</h2>;
    }

    if (!user) {
        return <h2>User profile not found.</h2>;
    }

    return (
        <>
            <Navbar />

            <div className="profile-container">

                <div className="profile-card">

                    <div className="profile-avatar">
                        {user.name.charAt(0).toUpperCase()}
                    </div>

                    <h1>My Profile</h1>

                    <p className="profile-subtitle">
                        Manage your TaskFlow account
                    </p>

                    {isEditing ? (

                        <form
                            className="profile-edit-form"
                            onSubmit={handleSave}
                        >
                            <div className="profile-item">
                                <label>Full Name</label>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="profile-item">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="profile-item">
                                <label>Account Created</label>
                                <p>
                                    {new Date(user.createdAt)
                                        .toLocaleDateString("en-IN")}
                                </p>
                            </div>

                            <div className="profile-actions">
                                <button type="submit">
                                    Save Changes
                                </button>

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>
                            </div>

                        </form>

                    ) : (

                        <>
                            <div className="profile-details">

                                <div className="profile-item">
                                    <label>Full Name</label>
                                    <p>{user.name}</p>
                                </div>

                                <div className="profile-item">
                                    <label>Email Address</label>
                                    <p>{user.email}</p>
                                </div>

                                <div className="profile-item">
                                    <label>Account Created</label>
                                    <p>
                                        {new Date(user.createdAt)
                                            .toLocaleDateString("en-IN")}
                                    </p>
                                </div>

                            </div>

                            <button
                                className="edit-profile-btn"
                                onClick={handleEditClick}
                            >
                                Edit Profile
                            </button>
                        </>

                    )}

                </div>

            </div>
        </>
    );
}

export default Profile;
