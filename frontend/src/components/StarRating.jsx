const StarRating = ({ rating, size = "md", interactive = false, onRate }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={`star-rating star-rating-${size}`}>
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          className={`star ${star <= Math.round(rating) ? "filled" : ""} ${interactive ? "interactive" : ""}`}
          disabled={!interactive}
          onClick={() => interactive && onRate?.(star)}
          aria-label={`${star} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default StarRating;
