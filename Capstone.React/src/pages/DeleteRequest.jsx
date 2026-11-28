import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function DeleteRequest() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [request, setRequest] = useState(null);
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
        } catch (error) {
          console.log(error.message);
            setMessage("Unable to load service request");
        }
    };

    const handleDelete = async () => {
        try {
            await api.get("/Delete", {
                params: {
                    id: id
                }
            });

            setMessage("Service request deleted successfully");

            setTimeout(() => {
                navigate("/home");
            }, 1500);

        } catch (error) {
          console.log(error.message);
            setMessage("Unable to delete service request");
        }
    };

    return (
        <div className="page-container">

            <header className="page-header">
                <div>
                    <h1>IT Service Desk</h1>
                    <p>Delete Service Request</p>
                </div>

                <button onClick={() => navigate("/home")}>
                    Back
                </button>
            </header>

            <main className="content">

                <div className="form-container">

                    <h2>Delete Service Request</h2>

                    {request && (
                        <>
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
                                <label>Justification</label>
                                <input
                                    type="text"
                                    value={request.justification}
                                    readOnly
                                />
                            </div>

                            <button onClick={handleDelete}>
                                Delete
                            </button>
                        </>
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

export default DeleteRequest;
