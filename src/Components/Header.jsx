import "./Header.css";

function Header() {
  return (
    <div className="header">

      <div className="left">

        <input
          className="search"
          placeholder="Search here..."
        />

        <select className="filter">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 6 months</option>
        </select>

      </div>

      <div className="right">

        <span className="icon">🔔</span>

        <div className="profile">
          <img src="https://i.pravatar.cc/40" alt="" />
          <div>
            <p>Admin User</p>
            <span>Super Admin</span>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Header;