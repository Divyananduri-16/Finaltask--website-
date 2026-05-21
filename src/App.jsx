<<<<<<< HEAD
import { Link, Routes, Route } from "react-router-dom";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Accounts from "./Pages/Accounts";
import Loans from "./Pages/Loans";
import Contact from "./Pages/Contact";

export default function App() {
  return (
    <>
      <nav className="navbar">
      <div className="logo">@MyBank</div>

      <div className="menu">
        <Link to="/">Home</Link>
        <Link to="/accounts">Accounts</Link>
        <Link to="/loans">Loans</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/loans" element={<Loans/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>

      <Footer />
    </>
  );
}

=======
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
>>>>>>> feature/admin-dashboard
