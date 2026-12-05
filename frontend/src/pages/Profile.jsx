import { useState, useEffect } from "react";
import { getProfile } from "../services/api";
import "./Profile.css";
import Navbar from "../components/Navbar";

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProfile() {
            try {
                const data = await getProfile();
                setUser(data.user);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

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
                                {new Date(user.createdAt).toLocaleDateString("en-IN")}
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}


export default Profile;