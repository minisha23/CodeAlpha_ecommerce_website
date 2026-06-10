import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import DashboardChart from "../components/DashboardChart";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [charts, setCharts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, chartsRes] = await Promise.all([
          api.get("/admin/stats"),
          api.get("/admin/charts"),
        ]);
        setStats(statsRes.data.stats);
        setCharts(chartsRes.data);
      } catch {
        setStats(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner message="Loading dashboard..." />;

  return (
    <div className="container page admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-nav">
          <Link to="/admin/products" className="btn btn-outline btn-sm">
            Manage Products
          </Link>
          <Link to="/admin/orders" className="btn btn-outline btn-sm">
            Manage Orders
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Users</span>
          <span className="stat-value">{stats?.totalUsers || 0}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Orders</span>
          <span className="stat-value">{stats?.totalOrders || 0}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Products</span>
          <span className="stat-value">{stats?.totalProducts || 0}</span>
        </div>
        <div className="stat-card highlight">
          <span className="stat-label">Total Revenue</span>
          <span className="stat-value">
            ${(stats?.totalRevenue || 0).toFixed(2)}
          </span>
        </div>
      </div>

      {charts && (
        <div className="charts-grid">
          <DashboardChart
            title="Revenue (Last 6 Months)"
            data={charts.revenue}
            color="#4f46e5"
          />
          <DashboardChart
            title="Orders (Last 6 Months)"
            data={charts.orders}
            color="#22c55e"
          />
          <DashboardChart
            title="User Growth (Last 6 Months)"
            data={charts.userGrowth}
            color="#f59e0b"
          />
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
