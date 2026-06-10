import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { useRecentlyViewed } from "../contexts/RecentlyViewedContext";
import { useToast } from "../contexts/ToastContext";
import LoadingSpinner from "../components/LoadingSpinner";
import StarRating from "../components/StarRating";
import ReviewSection from "../components/ReviewSection";
import RelatedProducts from "../components/RelatedProducts";
import RecentlyViewed from "../components/RecentlyViewed";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addRecentlyViewed } = useRecentlyViewed();
  const { addToast } = useToast();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data.product);
      addRecentlyViewed(data.product);
    } catch {
      setError("Product not found.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    addToast(`${product.name} added to cart!`);
  };

  const handleWishlist = async () => {
    const wasInWishlist = isInWishlist(product.id);
    const result = await toggleWishlist(product.id);
    if (result?.error === "login_required") {
      navigate("/login");
      return;
    }
    if (result?.success) {
      addToast(wasInWishlist ? "Removed from wishlist" : "Added to wishlist!");
    }
  };

  if (loading) return <LoadingSpinner message="Loading product..." />;

  if (error || !product) {
    return (
      <div className="container page">
        <p className="error-message">{error || "Product not found."}</p>
      </div>
    );
  }

  return (
    <div className="page product-details-page">
      <div className="container product-details">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-details-info">
          {product.category && (
            <span className="product-category-badge large">
              {product.category.name}
            </span>
          )}
          <h1>{product.name}</h1>
          {product.rating > 0 && (
            <div className="product-rating-display">
              <StarRating rating={product.rating} />
              <span>
                {product.rating.toFixed(1)} ({product.ratingCount} reviews)
              </span>
            </div>
          )}
          <p className="product-price large">${product.price.toFixed(2)}</p>
          <p className="product-description">{product.description}</p>

          <div className="quantity-selector">
            <label htmlFor="quantity">Quantity:</label>
            <div className="quantity-controls">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span id="quantity">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="product-actions">
            <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button
              className={`btn btn-outline btn-lg ${isInWishlist(product.id) ? "active" : ""}`}
              onClick={handleWishlist}
            >
              {isInWishlist(product.id) ? "♥ In Wishlist" : "♡ Add to Wishlist"}
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <ReviewSection
          productId={product.id}
          productRating={product.rating}
          ratingCount={product.ratingCount}
          onReviewAdded={fetchProduct}
        />
        <RelatedProducts productId={product.id} />
        <RecentlyViewed excludeId={product.id} />
      </div>
    </div>
  );
};

export default ProductDetails;
