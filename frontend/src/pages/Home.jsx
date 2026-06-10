import { useCallback, useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import SearchBar from "../components/SearchBar";
import ProductFilters from "../components/ProductFilters";
import Pagination from "../components/Pagination";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
    minRating: "",
  });
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });

  useEffect(() => {
    api.get("/categories").then(({ data }) => setCategories(data.categories));
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {
        page,
        limit: 12,
        sort,
        ...(search && { search }),
        ...(filters.category && { category: filters.category }),
        ...(filters.minPrice && { minPrice: filters.minPrice }),
        ...(filters.maxPrice && { maxPrice: filters.maxPrice }),
        ...(filters.minRating && { minRating: filters.minRating }),
      };
      const { data } = await api.get("/products", { params });
      setProducts(data.products);
      setPagination(data.pagination);
    } catch {
      setError("Failed to load products. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, [page, sort, search, filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ category: "", minPrice: "", maxPrice: "", minRating: "" });
    setSearch("");
    setSort("newest");
    setPage(1);
  };

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="container">
          <h1>Discover Premium Tech</h1>
          <p>
            Shop the latest gadgets and accessories with fast delivery and
            secure checkout.
          </p>
          <div className="hero-search">
            <SearchBar
              value={search}
              onChange={setSearch}
              onSearch={() => setPage(1)}
            />
          </div>
        </div>
      </section>

      <section className="container products-section">
        <div className="products-toolbar">
          <h2 className="section-title">
            Products {pagination.total > 0 && `(${pagination.total})`}
          </h2>
          <select
            className="sort-select"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        <div className="products-layout">
          <ProductFilters
            categories={categories}
            filters={filters}
            onFilterChange={handleFilterChange}
            onClear={clearFilters}
          />

          <div className="products-main">
            {error && <p className="error-message">{error}</p>}

            {loading ? (
              <div className="products-grid">
                {Array.from({ length: 8 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="empty-state enhanced">
                <h2>No products found</h2>
                <p>Try adjusting your search or filters.</p>
                <button className="btn btn-primary" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="products-grid">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <Pagination
                  page={page}
                  totalPages={pagination.totalPages}
                  onPageChange={setPage}
                />
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
