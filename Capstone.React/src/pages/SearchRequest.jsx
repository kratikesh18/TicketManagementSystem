import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function SearchRequest() {
    const navigate = useNavigate();

    const [userName, setUserName] = useState("");
    const [requests, setRequests] = useState([]);
    const [message, setMessage] = useState("");

    const handleSearch = async (e) => {
        e.preventDefault();

        setMessage("");
        setRequests([]);

        if (!userName.trim()) {
            setMessage("Please enter a username");
            return;
        }

        try {
            const response = await api.get("/GetRequestByuserName", {
                params: {
                    userName: userName
                }
            });

            setRequests(response.data);

            if (response.data.length === 0) {
                setMessage("No matching requests found");
            }

        } catch (error) {
            if (error.response?.status === 404) {
                setMessage("No matching requests found");
            } else {
                setMessage("Unable to search requests");
            }
        }
    };

    return (
        <div className="page-container">

            <header className="page-header">
                <div>
                    <h1>IT Service Desk</h1>
                    <p>Search Service Requests</p>
                </div>

                <button onClick={() => navigate("/admin")}>
                    Back
                </button>
            </header>

            <main className="content">

                <div className="form-container">

                    <h2>Search Requests</h2>

                    <form onSubmit={handleSearch}>

                        <div className="form-group">

                            <label>Username</label>

                            <input
                                type="text"
                                value={userName}
                                onChange={(e) =>
                                    setUserName(e.target.value)
                                }
                                placeholder="Enter username"
                            />

                        </div>

                        <button type="submit">
                            Search
                        </button>

                    </form>

                    {message && (
                        <p className="success-message">
                            {message}
                        </p>
                    )}

                </div>

                {requests.length > 0 && (

                    <div className="table-container mt-4">

                        <h2>Search Results</h2>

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
                                            {request.raisedBy}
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

export default SearchRequest;
