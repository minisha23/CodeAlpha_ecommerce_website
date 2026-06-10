const ProductFilters = ({
  categories,
  filters,
  onFilterChange,
  onClear,
}) => {
  return (
    <aside className="product-filters">
      <div className="filters-header">
        <h3>Filters</h3>
        <button type="button" className="btn-link" onClick={onClear}>
          Clear all
        </button>
      </div>

      <div className="filter-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={filters.category}
          onChange={(e) => onFilterChange("category", e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name} ({cat._count?.products || 0})
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Price Range</label>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            min="0"
            value={filters.minPrice}
            onChange={(e) => onFilterChange("minPrice", e.target.value)}
          />
          <span>—</span>
          <input
            type="number"
            placeholder="Max"
            min="0"
            value={filters.maxPrice}
            onChange={(e) => onFilterChange("maxPrice", e.target.value)}
          />
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="minRating">Minimum Rating</label>
        <select
          id="minRating"
          value={filters.minRating}
          onChange={(e) => onFilterChange("minRating", e.target.value)}
        >
          <option value="">Any Rating</option>
          <option value="4">4+ Stars</option>
          <option value="3">3+ Stars</option>
          <option value="2">2+ Stars</option>
        </select>
      </div>
    </aside>
  );
};

export default ProductFilters;
