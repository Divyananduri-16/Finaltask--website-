import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./Pages/admin/auth/Login";
import Signup from "./Pages/admin/auth/Signup";
import ResetPassword from "./Pages/admin/auth/ResetPassword";

import Dashboard from "./Pages/admin/admin-dashboard/Dashboard";
import UserManagement from "./Pages/admin/admin-dashboard/UserManagement";

function App() {
  return (
    <Routes>

      {/* Default Route */}
      <Route
        path="/"
        element={<Navigate to="/admin/login" />}
      />

      {/* Auth Routes */}
      <Route
        path="/admin/login"
        element={<Login />}
      />

      <Route
        path="/admin/signup"
        element={<Signup />}
      />

      <Route
        path="/admin/reset-password"
        element={<ResetPassword />}
      />

      {/* Dashboard Routes */}
      <Route
        path="/admin/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/admin/users"
        element={<UserManagement />}
      />

    </Routes>
  );
}

export default App;