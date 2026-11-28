import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminHome() {
    const [requests, setRequests] = useState([]);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        loadRequests();
    }, []);

    const loadRequests = async () => {
        try {
            const response = await api.get("/GetAllRequest");
            setRequests(response.data);
        } catch (error) {
          console.log(error.message);
            setMessage("Unable to load service requests");
        }
    };

    const handleClose = async (id) => {
        try {
            await api.get("/CloseRequest", {
                params: {
                    id: id
                }
            });

            setMessage("Service request closed successfully");

            // Refresh the table
            loadRequests();

        } catch (error) {
          console.log(error.message);
            setMessage("Unable to close service request");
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
                    <p>Admin Service Requests</p>
                </div>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </header>

            <main className="content">

                <div className="content-header">
                    <h2>View Service Requests</h2>

                    <button onClick={() => navigate("/admin/search")}>
                        Search Requests
                    </button>
                </div>

                {message && (
                    <p className="success-message">
                        {message}
                    </p>
                )}

                {requests.length === 0 ? (
                    <p>No service requests found.</p>
                ) : (
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Request ID</th>
                                    <th>Description</th>
                                    <th>Details</th>
                                    <th>Raised By</th>
                                    <th>Raised On</th>
                                    <th>Justification</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {requests.map((request) => (
                                    <tr key={request.requestId}>
                                        <td>{request.requestId}</td>
                                        <td>{request.description}</td>
                                        <td>{request.details}</td>
                                        <td>{request.raisedBy}</td>
                                        <td>
                                            {new Date(request.raisedOn).toLocaleDateString()}
                                        </td>
                                        <td>{request.justification}</td>
                                        <td>
                                            {request.reqStatus === 1
                                                ? "Open"
                                                : "Closed"}
                                        </td>
                                        <td>
                                            {request.reqStatus === 1 ? (
                                                <button
                                                    onClick={() =>
                                                        handleClose(request.requestId)
                                                    }
                                                >
                                                    Close
                                                </button>
                                            ) : (
                                                <span>Closed</span>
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

export default AdminHome;
