const StatsCard = ({ stats }) => {
  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-value">{stats.total}</div>
        <div className="stat-label">Total Tasks</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-value">{stats.active}</div>
        <div className="stat-label">Active</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-value">{stats.completed}</div>
        <div className="stat-label">Completed</div>
      </div>
      
      <div className="stat-card highlight">
        <div className="stat-value">{stats.highPriority}</div>
        <div className="stat-label">High Priority</div>
      </div>
    </div>
  );
};

export default StatsCard;