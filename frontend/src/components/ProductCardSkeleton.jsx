const ProductCardSkeleton = () => (
  <article className="product-card skeleton-card">
    <div className="skeleton skeleton-image" />
    <div className="product-card-body">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text short" />
      <div className="product-card-footer">
        <div className="skeleton skeleton-price" />
        <div className="skeleton skeleton-button" />
      </div>
    </div>
  </article>
);

export default ProductCardSkeleton;
