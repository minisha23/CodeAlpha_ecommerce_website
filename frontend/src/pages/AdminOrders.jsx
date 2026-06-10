import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useToast } from "../contexts/ToastContext";
import LoadingSpinner from "../components/LoadingSpinner";
import OrderTimeline from "../components/OrderTimeline";

const STATUSES = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED"];

const AdminOrders = () => {
  const { addToast } = useToast();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get("/admin/orders");
      setOrders(data.orders);
    } catch {
      addToast("Failed to load orders", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      await api.patch(`/admin/orders/${orderId}/status`, { status });
      addToast(`Order #${orderId} updated to ${status}`);
      fetchOrders();
    } catch (err) {
      addToast(err.response?.data?.message || "Update failed", "error");
    }
  };

  if (loading) return <LoadingSpinner message="Loading orders..." />;

  return (
    <div className="container page admin-page">
      <div className="admin-header">
        <h1>Manage Orders</h1>
        <Link to="/admin" className="btn btn-outline btn-sm">Dashboard</Link>
      </div>

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card admin-order-card">
            <div className="order-header">
              <div>
                <h3>Order #{order.id}</h3>
                <p className="order-date">
                  {order.user?.name} ({order.user?.email})
                </p>
                <p className="order-date">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="admin-order-actions">
                <span className="order-total">${order.total.toFixed(2)}</span>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  className="status-select"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <OrderTimeline status={order.status} />

            <div className="order-items">
              {order.orderItems.map((item) => (
                <div key={item.id} className="order-item">
                  <img src={item.product.image} alt="" />
                  <div>
                    <p className="order-item-name">{item.product.name}</p>
                    <p className="order-item-meta">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrders;
