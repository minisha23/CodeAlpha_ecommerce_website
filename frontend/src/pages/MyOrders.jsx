import { useEffect, useState } from "react";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import OrderTimeline from "../components/OrderTimeline";
import EmptyState from "../components/EmptyState";

const statusLabels = {
  PENDING: "Pending",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/my-orders");
        setOrders(data.orders);
      } catch {
        setError("Failed to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <LoadingSpinner message="Loading your orders..." />;

  return (
    <div className="container page orders-page">
      <h1>My Orders</h1>
      {error && <p className="error-message">{error}</p>}

      {orders.length === 0 ? (
        <EmptyState
          icon="📦"
          title="No orders yet"
          message="When you place an order, it will appear here with tracking details."
          actionLabel="Browse Products"
          actionTo="/"
        />
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p className="order-date">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <span className={`order-status-badge status-${order.status?.toLowerCase()}`}>
                    {statusLabels[order.status] || order.status}
                  </span>
                </div>
                <span className="order-total">${order.total.toFixed(2)}</span>
              </div>

              <OrderTimeline status={order.status || "PENDING"} />

              <div className="order-items">
                {order.orderItems.map((item) => (
                  <div key={item.id} className="order-item">
                    <img src={item.product.image} alt={item.product.name} />
                    <div>
                      <p className="order-item-name">{item.product.name}</p>
                      <p className="order-item-meta">
                        Qty: {item.quantity} &times; $
                        {item.product.price.toFixed(2)}
                      </p>
                    </div>
                    <span className="order-item-price">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
