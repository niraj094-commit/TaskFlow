import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
import { API_URL } from "../services/api";
import { toast } from "react-toastify";

function Login(){
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
        const response = await fetch(
            `${API_URL}/auth/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
               })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            toast.error(data.message || "Login failed");
            return;
        }

        // Save JWT token
        localStorage.setItem("token", data.token);

        toast.success("Login successful!");
        navigate("/dashboard");

    } catch (error) {
        console.error("Login error:", error);
        toast.error("Unable to connect to server");
    }
};


    return (
        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-brand">
                    <h1>TaskFlow</h1>
                    <p>Organize. Prioritize. Achieve.</p>
                </div>

                <div className="auth-heading">
                    <h2>Welcome Back!</h2>
                    <p>Login to continue to TaskFlow</p>
                </div>

                <form className="auth-form" onSubmit={handleLogin}>

                    {/* Keep your existing email input and its props */}
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    {/* Keep your existing password input and its props */}
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />

                    <button type="submit">Login</button>

                </form>

                <p className="auth-switch">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;