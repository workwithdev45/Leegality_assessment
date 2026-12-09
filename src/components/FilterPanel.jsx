import { useState } from 'react';
import PriceFilter from './PriceFilter';

const BRANDS_TO_SHOW = 8;

const FilterPanel = ({
  filters,
  onFilterChange,
  onClearAll,
  categories,
  categoriesLoading,
  categoriesError,
  onRetryCategories,
  brands,
  brandsLoading,
}) => {
  const [showAllBrands, setShowAllBrands] = useState(false);

  const isAnyFilterApplied =
    filters.category || filters.minPrice || filters.maxPrice || filters.brands.length > 0;

  // brand which is already selected should not hide when list is collapsed
  let brandsToShow = brands;
  if (!showAllBrands) {
    brandsToShow = brands.filter(
      (brand, index) => index < BRANDS_TO_SHOW || filters.brands.includes(brand.name)
    );
  }

  const handleCategoryChange = (e) => {
    // old category brands will not be there in new category so clearing it
    onFilterChange({ category: e.target.value, brands: [] });
  };

  const handleBrandClick = (brandName) => {
    let selectedBrands;
    if (filters.brands.includes(brandName)) {
      selectedBrands = filters.brands.filter((name) => name !== brandName);
    } else {
      selectedBrands = [...filters.brands, brandName];
    }
    onFilterChange({ brands: selectedBrands });
  };

  const renderBrands = () => {
    if (brandsLoading) {
      return <p className="hintText">Loading...</p>;
    }

    if (brands.length === 0) {
      return <p className="hintText">No brands for this selection.</p>;
    }

    return (
      <ul className="brandOptions">
        {brandsToShow.map((brand) => (
          <li key={brand.name}>
            <label>
              <input
                type="checkbox"
                checked={filters.brands.includes(brand.name)}
                onChange={() => handleBrandClick(brand.name)}
              />
              <span>{brand.name}</span>
              <span className="brandCount">{brand.count}</span>
            </label>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <form className="filterBox" onSubmit={(e) => e.preventDefault()}>
      <header className="filterHeader">
        <h2>Filters</h2>
        {isAnyFilterApplied && (
          <button type="button" className="textBtn" onClick={onClearAll}>
            Clear all
          </button>
        )}
      </header>

      <section className="filterSection">
        <h3>Category</h3>
        {categoriesError ? (
          <p className="hintText">
            Couldn't load categories.{' '}
            <button type="button" className="textBtn" onClick={onRetryCategories}>Retry</button>
          </p>
        ) : (
          <select value={filters.category} disabled={categoriesLoading} onChange={handleCategoryChange}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        )}
      </section>

      <section className="filterSection">
        <h3>Price</h3>
        <PriceFilter
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onPriceChange={(min, max) => onFilterChange({ minPrice: min, maxPrice: max })}
        />
      </section>

      <section className="filterSection">
        <h3>Brand</h3>
        {renderBrands()}
        {brands.length > BRANDS_TO_SHOW && (
          <button type="button" className="textBtn" onClick={() => setShowAllBrands(!showAllBrands)}>
            {showAllBrands ? 'Show less' : `Show all ${brands.length}`}
          </button>
        )}
      </section>
    </form>
  );
};

export default FilterPanel;
