import { useWishlist } from "../contexts/WishlistContext";
import { useCart } from "../contexts/CartContext";
import { useToast } from "../contexts/ToastContext";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";

const Wishlist = () => {
  const { wishlist, loading, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleMoveToCart = async (product) => {
    addToCart(product);
    await removeFromWishlist(product.id);
    addToast(`${product.name} moved to cart!`);
  };

  if (loading) return <LoadingSpinner message="Loading wishlist..." />;

  return (
    <div className="container page wishlist-page">
      <h1>My Wishlist</h1>

      {wishlist.length === 0 ? (
        <EmptyState
          icon="♥"
          title="Your wishlist is empty"
          message="Save items you love by clicking the heart on any product."
          actionLabel="Explore Products"
          actionTo="/"
        />
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div key={product.id} className="wishlist-item">
              <ProductCard product={product} />
              <div className="wishlist-actions">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleMoveToCart(product)}
                >
                  Move to Cart
                </button>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={async () => {
                    await removeFromWishlist(product.id);
                    addToast("Removed from wishlist");
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
