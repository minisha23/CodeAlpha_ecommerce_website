import { Link } from "react-router-dom";
import { useRecentlyViewed } from "../contexts/RecentlyViewedContext";

const RecentlyViewed = ({ excludeId }) => {
  const { recentlyViewed } = useRecentlyViewed();
  const items = recentlyViewed.filter((p) => p.id !== excludeId);

  if (items.length === 0) return null;

  return (
    <section className="recently-viewed">
      <h2 className="section-title">Recently Viewed</h2>
      <div className="recently-viewed-grid">
        {items.slice(0, 4).map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="recently-viewed-item"
          >
            <img src={product.image} alt={product.name} />
            <span>{product.name}</span>
            <span className="product-price">${product.price.toFixed(2)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;
