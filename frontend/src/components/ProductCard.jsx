import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useToast } from "../contexts/ToastContext";
import StarRating from "./StarRating";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    addToast(`${product.name} added to cart!`);
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.category && (
          <span className="product-category-badge">{product.category.name}</span>
        )}
      </Link>
      <div className="product-card-body">
        <Link to={`/products/${product.id}`} className="product-card-title">
          {product.name}
        </Link>
        {product.rating > 0 && (
          <div className="product-card-rating">
            <StarRating rating={product.rating} size="sm" />
            <span>({product.ratingCount})</span>
          </div>
        )}
        <p className="product-card-description">
          {product.description.slice(0, 80)}...
        </p>
        <div className="product-card-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button className="btn btn-primary btn-sm" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
