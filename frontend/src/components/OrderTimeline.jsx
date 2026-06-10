const STEPS = [
  { key: "PENDING", label: "Pending" },
  { key: "PROCESSING", label: "Processing" },
  { key: "SHIPPED", label: "Shipped" },
  { key: "DELIVERED", label: "Delivered" },
];

const OrderTimeline = ({ status }) => {
  const currentIndex = STEPS.findIndex((s) => s.key === status);

  return (
    <div className="order-timeline">
      {STEPS.map((step, index) => (
        <div
          key={step.key}
          className={`timeline-step ${index <= currentIndex ? "completed" : ""} ${index === currentIndex ? "current" : ""}`}
        >
          <div className="timeline-dot" />
          <span className="timeline-label">{step.label}</span>
          {index < STEPS.length - 1 && <div className="timeline-line" />}
        </div>
      ))}
    </div>
  );
};

export default OrderTimeline;
