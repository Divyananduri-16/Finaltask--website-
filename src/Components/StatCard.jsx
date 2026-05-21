import "./StatCard.css";

function StatCard({ title, value, change, Icon, color }) {
  return (
    <div className="stat-card">

      <div className="stat-top">

        <div>
          <p className="stat-title">{title}</p>
          <h2>{value}</h2>
          <span className="stat-change">{change}</span>
        </div>

        <div
          className="stat-icon"
          style={{ background: color }}
        >
          <Icon />
        </div>

      </div>

    </div>
  );
}

export default StatCard;