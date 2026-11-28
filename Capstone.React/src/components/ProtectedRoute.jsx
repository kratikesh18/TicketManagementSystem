import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, adminOnly = false }) {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (adminOnly && user.roleId !== 1) {
        return <Navigate to="/home" replace />;
    }

    return children;
}

export default ProtectedRoute;