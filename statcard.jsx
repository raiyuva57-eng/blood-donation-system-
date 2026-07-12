const StatCard = ({ icon, label, value, bgClass }) => (
  <div className={`bd-stat-card ${bgClass}`}>
    <div>
      <div className="small opacity-75">{label}</div>
      <div className="fs-3 fw-bold">{value}</div>
    </div>
    <div className="icon-wrap">{icon}</div>
  </div>
);

export default StatCard;