const DashboardChart = ({ title, data, color = "var(--primary)" }) => {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="dashboard-chart">
      <h3>{title}</h3>
      <div className="chart-bars">
        {data.map((item) => (
          <div key={item.month} className="chart-bar-group">
            <div
              className="chart-bar"
              style={{
                height: `${(item.value / max) * 100}%`,
                background: color,
              }}
              title={`${item.month}: ${item.value}`}
            />
            <span className="chart-label">{item.month}</span>
            <span className="chart-value">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardChart;
