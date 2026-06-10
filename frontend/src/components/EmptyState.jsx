import { Link } from "react-router-dom";

const EmptyState = ({ icon, title, message, actionLabel, actionTo }) => {
  return (
    <div className="empty-state enhanced">
      {icon && <div className="empty-state-icon">{icon}</div>}
      <h2>{title}</h2>
      <p>{message}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn btn-primary">
          {actionLabel}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
