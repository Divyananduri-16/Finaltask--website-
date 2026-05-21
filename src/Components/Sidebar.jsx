import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaChartBar,
  FaShoppingCart,
  FaFileAlt,
  FaCog,
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  
  const handleLogout = () => {
   

    navigate("/admin/login"); //for logout
  };

  return (
    <div className="sidebar">

      {/* Logo */}
      <h2 className="logo">⚡ Admin Panel</h2>

      {/* Navigation */}
      <nav className="menu">

        <NavLink to="/admin/dashboard">
          <FaHome /> <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin/users">
          <FaUsers /> <span>Users</span>
        </NavLink>

        <NavLink to="/admin/analytics">
          <FaChartBar /> <span>Analytics</span>
        </NavLink>

        <NavLink to="/admin/orders">
          <FaShoppingCart /> <span>Orders</span>
        </NavLink>

        <NavLink to="/admin/reports">
          <FaFileAlt /> <span>Reports</span>
        </NavLink>

        <NavLink to="/admin/settings">
          <FaCog /> <span>Settings</span>
        </NavLink>

      </nav>

      
      <div className="logout" onClick={handleLogout}>
        Logout
      </div>

    </div>
  );
}

export default Sidebar;