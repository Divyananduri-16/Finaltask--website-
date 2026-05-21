import Sidebar from "../../../Components/Sidebar";
import Header from "../../../Components/Header";
import StatCard from "../../../Components/StatCard";

import LineChartBox from "../../../Components/LineChartBox";
import PieChartBox from "../../../Components/PieChartBox";

import { FaUsers, FaShoppingCart, FaDollarSign } from "react-icons/fa";
import { MdBrandingWatermark } from "react-icons/md";

import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="main">

        {/* Header */}
        <Header />

        <div className="dashboard-content">

          {/* Title */}
          <h2>Welcome back, Admin 👋</h2>
          <p>Here's what's happening in your system today.</p>

          {/* Stat Cards */}
          <div className="stats">

            <StatCard
              title="Total Users"
              value="12,450"
              change="+12.5%"
              Icon={FaUsers}
              color="#6366f1"
            />

            <StatCard
              title="Total Brands"
              value="320"
              change="+8.2%"
              Icon={MdBrandingWatermark}
              color="#a855f7"
            />

            <StatCard
              title="Orders"
              value="8,756"
              change="+15.3%"
              Icon={FaShoppingCart}
              color="#3b82f6"
            />

            <StatCard
              title="Revenue"
              value="$1.45M"
              change="+10.7%"
              Icon={FaDollarSign}
              color="#22c55e"
            />

          </div>

          {/* Charts */}
          <div className="charts">

            <div className="chart-box large">
              <h3>Sales Overview</h3>
              <LineChartBox />
            </div>

            <div className="chart-box">
              <h3>Top Brands</h3>
              <PieChartBox />
            </div>

          </div>

          {/* Bottom Section */}
          <div className="bottom">

            {/* Recent Users */}
            <div className="card">
              <h3>Recent Users</h3>

              <div className="user">
                <img src="https://i.pravatar.cc/40?img=1" />
                <div>
                  <p>Jane Cooper</p>
                  <span>jane@email.com</span>
                </div>
              </div>

              <div className="user">
                <img src="https://i.pravatar.cc/40?img=2" />
                <div>
                  <p>Cody Fisher</p>
                  <span>cody@email.com</span>
                </div>
              </div>

              <div className="user">
                <img src="https://i.pravatar.cc/40?img=3" />
                <div>
                  <p>Esther Howard</p>
                  <span>esther@email.com</span>
                </div>
              </div>

            </div>

            {/* Activities */}
            <div className="card">
              <h3>Recent Activities</h3>

              <div className="activity">
                <p>Brand "Nike" onboarded</p>
                <span>2 mins ago</span>
              </div>

              <div className="activity">
                <p>User "Jane Cooper" registered</p>
                <span>15 mins ago</span>
              </div>

              <div className="activity">
                <p>Order #12345 placed</p>
                <span>1 hour ago</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;