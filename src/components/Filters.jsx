
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  RotateCcw
} from 'lucide-react';

import './Filters.css';

function Filters({
  searchTerm,
  setSearchTerm,
  category,
  setCategory,
  sortOrder,
  setSortOrder,
  categories,
  resetFilters
}) {
  return (
    <section className="filters-section">

      <div className="filters-title">
        <div>
          <SlidersHorizontal size={21} />
          <h3>Find Your Products</h3>
        </div>

        <button className="reset-button" onClick={resetFilters}>
          <RotateCcw size={15} />
          Reset Filters
        </button>
      </div>

      <div className="filters-controls">

        <div className="filter-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-select">
          <label>Category</label>

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            {categories.map(item => (
              <option key={item} value={item}>
                {item === 'All' ? 'All Categories' : item}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-select">
          <label>
            <ArrowUpDown size={15} />
            Sort By Price
          </label>

          <select
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
          >
            <option value="default">Default Sorting</option>
            <option value="low-to-high">Low to High</option>
            <option value="high-to-low">High to Low</option>
          </select>
        </div>

      </div>
    </section>
  );
}

export default Filters;
