import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    }

    return (
        <nav className="navbar">
            <div className="navbar-container">

                <NavLink to="/dashboard" className="navbar-brand">
                    TaskFlow
                </NavLink>

                <div className="navbar-links">

                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/profile"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        My Profile
                    </NavLink>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;