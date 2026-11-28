import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function ReopenRequest() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [request, setRequest] = useState(null);
    const [justification, setJustification] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadRequest();
    }, []);

    const loadRequest = async () => {
        try {
            const response = await api.get("/GetRequestById", {
                params: {
                    reqId: id
                }
            });

            setRequest(response.data);
            setJustification(response.data.justification || "");
        } catch (error) {
            console.log(error.message)
            setMessage("Unable to load service request");
        }
    };

    const handleReopen = async (e) => {
        e.preventDefault();

        if (!justification.trim()) {
            setMessage("Justification is mandatory");
            return;
        }

        try {
            const reopenRequest = {
                requestId: request.requestId,
                description: request.description,
                details: request.details,
                raisedBy: request.raisedBy,
                raisedOn: request.raisedOn,
                justification: justification,
                reqStatus: request.reqStatus
            };

            await api.post("/reopen", reopenRequest);

            setMessage("Service request re-opened successfully");

            setTimeout(() => {
                navigate("/home");
            }, 1500);

        } catch (error) {
            console.error(error);

            if (error.response?.status === 400) {
                setMessage("Please provide a valid justification");
            } else {
                setMessage("Unable to re-open service request");
            }
        }
    };

    return (
        <div className="page-container">

            <header className="page-header">
                <div>
                    <h1>IT Service Desk</h1>
                    <p>Re-Open Service Request</p>
                </div>

                <button onClick={() => navigate("/home")}>
                    Back
                </button>
            </header>

            <main className="content">

                <div className="form-container">

                    <h2>Re-Open Request</h2>

                    {request && (
                        <form onSubmit={handleReopen}>

                            <div className="form-group">
                                <label>Request ID</label>
                                <input
                                    type="text"
                                    value={request.requestId}
                                    readOnly
                                />
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <input
                                    type="text"
                                    value={request.description}
                                    readOnly
                                />
                            </div>

                            <div className="form-group">
                                <label>Details</label>
                                <textarea
                                    value={request.details}
                                    readOnly
                                    rows="4"
                                />
                            </div>

                            <div className="form-group">
                                <label>Raised By</label>
                                <input
                                    type="text"
                                    value={request.raisedBy}
                                    readOnly
                                />
                            </div>

                            <div className="form-group">
                                <label>Raised On</label>
                                <input
                                    type="text"
                                    value={new Date(
                                        request.raisedOn
                                    ).toLocaleDateString()}
                                    readOnly
                                />
                            </div>

                            <div className="form-group">
                                <label>Justification</label>

                                <input
                                    type="text"
                                    value={justification}
                                    onChange={(e) =>
                                        setJustification(e.target.value)
                                    }
                                    maxLength="50"
                                    placeholder="Enter reason for re-opening"
                                />
                            </div>

                            <button type="submit">
                                Re-Open
                            </button>

                        </form>
                    )}

                    {message && (
                        <p className="success-message">
                            {message}
                        </p>
                    )}

                </div>

            </main>

        </div>
    );
}

export default ReopenRequest;