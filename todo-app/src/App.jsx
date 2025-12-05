import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import Todos from "./pages/todos";
import Home from "./pages/home";

import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminUserDetail from "./pages/AdminUserDetail.jsx";   // <-- REQUIRED IMPORT
import NotAuthorized from "./pages/NotAuthorized";

import AdminRoute from "./AdminRout.jsx";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* --------- PUBLIC ROUTES --------- */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />

        {/* --------- USER ROUTES --------- */}
        <Route
          path="/todos"
          element={
            <PrivateRoute>
              <Todos />
            </PrivateRoute>
          }
        />

        {/* --------- ADMIN ROUTES --------- */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/user/:id"
          element={
            <AdminRoute>
              <AdminUserDetail />
            </AdminRoute>
          }
        />

        {/* --------- UNAUTHORIZED --------- */}
        <Route path="/not-authorized" element={<NotAuthorized />} />

        {/* --------- DEFAULT --------- */}
        <Route path="/" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
