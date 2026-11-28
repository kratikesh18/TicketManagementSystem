import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function UserHome() {
    const [requests, setRequests] = useState([]);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        if (!user) {
            navigate("/");
            return;
        }

        loadRequests();
    }, []);

    const loadRequests = async () => {
        try {
            const response = await api.get("/GetRequestByuserName", {
                params: {
                    userName: user.userName
                }
            });

            setRequests(response.data);
            setMessage("");
        } catch (error) {
            setRequests([]);

            if (error.response?.status === 404) {
                setMessage("No service requests found.");
            } else {
                setMessage("Unable to load service requests.");
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="page-container">

            <header className="page-header">
                <div>
                    <h1>IT Service Desk</h1>
                    <p>
                        Welcome, {user?.userName}
                    </p>
                </div>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </header>

            <main className="content">

                <div className="content-header">
                    <h2>View Service Requests</h2>

                    <button onClick={() => navigate("/raise-request")}>
                        Raise New Request
                    </button>
                </div>

                {message && (
                    <p className="success-message">
                        {message}
                    </p>
                )}

                {requests.length > 0 && (
                    <div className="table-container">

                        <table>

                            <thead>
                                <tr>
                                    <th>Request ID</th>
                                    <th>Description</th>
                                    <th>Details</th>
                                    <th>Raised On</th>
                                    <th>Justification</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {requests.map((request) => (

                                    <tr key={request.requestId}>

                                        <td>
                                            {request.requestId}
                                        </td>

                                        <td>
                                            {request.description}
                                        </td>

                                        <td>
                                            {request.details}
                                        </td>

                                        <td>
                                            {new Date(
                                                request.raisedOn
                                            ).toLocaleDateString()}
                                        </td>

                                        <td>
                                            {request.justification}
                                        </td>

                                        <td>
                                            {request.reqStatus === 1
                                                ? "Open"
                                                : "Closed"}
                                        </td>

                                        <td>

                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/delete-request/${request.requestId}`
                                                    )
                                                }
                                            >
                                                Delete
                                            </button>

                                            {request.reqStatus === 2 && (
                                                <button
                                                    onClick={() =>
                                                        navigate(
                                                            `/reopen-request/${request.requestId}`
                                                        )
                                                    }
                                                >
                                                    Re-Open
                                                </button>
                                            )}

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>
                )}

            </main>

        </div>
    );
}

export default UserHome;