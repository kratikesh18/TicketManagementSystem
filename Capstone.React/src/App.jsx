import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import AdminHome from "./pages/AdminHome";
import UserHome from "./pages/UserHome";
import RaiseRequest from "./pages/RaiseRequest";
import DeleteRequest from "./pages/DeleteRequest";
import ReopenRequest from "./pages/ReopenRequest";
import SearchRequest from "./pages/SearchRequest";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>
        

                    {/* Public */}
                    <Route path="/" element={<Login />} />

                    {/* Admin Home */}
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <AdminHome />
                            </ProtectedRoute>
                        }
                    />

                    {/* Admin Search */}
                    <Route
                        path="/admin/search"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <SearchRequest />
                            </ProtectedRoute>
                        }
                    />

                    {/* User Home */}
                    <Route
                        path="/home"
                        element={
                            <ProtectedRoute>
                                <UserHome />
                            </ProtectedRoute>
                        }
                    />

                    {/* Raise Request */}
                    <Route
                        path="/raise-request"
                        element={
                            <ProtectedRoute>
                                <RaiseRequest />
                            </ProtectedRoute>
                        }
                    />

                    {/* Delete Request */}
                    <Route
                        path="/delete-request/:id"
                        element={
                            <ProtectedRoute>
                                <DeleteRequest />
                            </ProtectedRoute>
                        }
                    />

                    {/* Re-open Request */}
                    <Route
                        path="/reopen-request/:id"
                        element={
                            <ProtectedRoute>
                                <ReopenRequest />
                            </ProtectedRoute>
                        }
                    />
            </Routes>
        </BrowserRouter>
    );
}

export default App;