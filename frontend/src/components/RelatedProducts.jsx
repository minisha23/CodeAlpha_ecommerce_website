import { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

const RelatedProducts = ({ productId }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelated = async () => {
      try {
        const { data } = await api.get(`/products/${productId}/related`);
        setProducts(data.products);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRelated();
  }, [productId]);

  if (!loading && products.length === 0) return null;

  return (
    <section className="related-products">
      <h2 className="section-title">Related Products</h2>
      <div className="products-grid">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))
          : products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
