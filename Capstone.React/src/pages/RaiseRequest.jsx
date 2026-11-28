import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function RaiseRequest() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [description, setDescription] = useState("");
    const [details, setDetails] = useState("");
    const [justification, setJustification] = useState("");

    const [message, setMessage] = useState("");
    const [requestId, setRequestId] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setRequestId(null);

        if (!description || !details || !justification) {
            setMessage("Please fill in all required fields");
            return;
        }

        try {
            const newRequest = {
                description: description,
                details: details,
                raisedBy: user.userName,
                justification: justification
            };

            const response = await api.post(
                "/CreateNewSerRequest",
                newRequest
            );

            setRequestId(response.data.requestId);
            setMessage("Service request created successfully");

            //clearing form data
            setDescription("");
            setDetails("");
            setJustification("");

        } catch (error) {
            console.error(error);

            if (error.response?.status === 400) {
                setMessage("Please enter valid request details");
            } else {
                setMessage("Unable to create service request");
            }
        }
    };

    const handleBack = () => {
        navigate("/home");
    };

    return (
        <div className="page-container">

            <header className="page-header">
                <div>
                    <h1>IT Service Desk</h1>
                    <p>Raise New Service Request</p>
                </div>

                <button onClick={handleBack}>
                    Back
                </button>
            </header>

            <main className="content">

                <div className="form-container">

                    <h2>Add Service Request</h2>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Description</label>

                            <input
                                type="text"
                                value={description}
                                onChange={(e) =>
                                    setDescription(e.target.value)
                                }
                                maxLength="50"
                                placeholder="Enter request description"
                            />
                        </div>

                        <div className="form-group">
                            <label>Details</label>

                            <textarea
                                value={details}
                                onChange={(e) =>
                                    setDetails(e.target.value)
                                }
                                maxLength="100"
                                placeholder="Enter request details"
                                rows="5"
                            />
                        </div>

                        <div className="form-group">
                            <label>Raised By</label>

                            <input
                                type="text"
                                value={user?.userName || ""}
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
                                placeholder="Enter justification"
                            />
                        </div>

                        <button type="submit">
                            Save
                        </button>

                    </form>

                    {message && (
                        <p className="success-message">
                            {message}
                        </p>
                    )}

                    {requestId && (
                        <div className="request-id">
                            Request ID: <strong>{requestId}</strong>
                        </div>
                    )}

                </div>

            </main>

        </div>
    );
}

export default RaiseRequest;