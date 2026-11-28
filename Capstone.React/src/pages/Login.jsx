import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!userName || !password) {
            setMessage("Please enter username and password");
            return;
        }

        try {
            const response = await api.get("/Authenticate", {
                params: {
                    userName: userName,
                    password: password
                }
            });

            const user = response.data;

            // Store logged-in user
            localStorage.setItem("user", JSON.stringify(user));

            // Redirect based on RoleId
            if (user.roleId === 1) {
                navigate("/admin");
            } else {
                navigate("/home");
            }

        } catch (error) {
            if (error.response?.status === 404) {
                setMessage("Invalid username or password");
            } else {
                setMessage("Unable to connect to the server");
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">

                <h1>IT Service Desk</h1>
                <h2>Login</h2>

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            placeholder="Enter username"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                        />
                    </div>

                    <button type="submit">
                        Login
                    </button>

                </form>

                {message && (
                    <p className="error-message">
                        {message}
                    </p>
                )}

            </div>
        </div>
    );
}

export default Login;