import { useEffect, useMemo, useState } from 'react';
import { fetchCategories, fetchProducts } from '../api';
import useFilters from '../hooks/useFilters';
import useFetch from '../hooks/useFetch';
import FilterPanel from '../components/FilterPanel';
import ProductCard, { ProductCardLoader } from '../components/ProductCard';
import Pagination from '../components/Pagination';

const PRODUCTS_PER_PAGE = 12;

const ProductList = () => {
  const { filters, updateFilters, clearFilters } = useFilters();
  const [showFilters, setShowFilters] = useState(false);

  const categoriesApi = useFetch(fetchCategories, []);
  const productsApi = useFetch(
    (signal) => fetchProducts(filters.category, signal),
    [filters.category]
  );

  const categories = categoriesApi.data || [];
  const productsLoading = productsApi.loading;
  const productsError = productsApi.error;
  const allProducts = useMemo(() => productsApi.data || [], [productsApi.data]);

  // brand list we are making from products only along with count of each brand
  const brands = useMemo(() => {
    const brandCount = {};

    allProducts.forEach((product) => {
      if (!product.brand) return;
      brandCount[product.brand] = (brandCount[product.brand] || 0) + 1;
    });

    return Object.keys(brandCount)
      .sort()
      .map((name) => ({ name, count: brandCount[name] }));
  }, [allProducts]);

  // api is not having price and brand filter so doing it here on full list
  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false;
      }
      if (filters.minPrice !== '' && product.price < Number(filters.minPrice)) {
        return false;
      }
      if (filters.maxPrice !== '' && product.price > Number(filters.maxPrice)) {
        return false;
      }
      return true;
    });
  }, [allProducts, filters.brands.join(), filters.minPrice, filters.maxPrice]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE) || 1;
  const currentPage = Math.min(filters.page, totalPages);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const productsOnPage = filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const selectedCategory = categories.find((category) => category.slug === filters.category);

  let appliedFilterCount = filters.brands.length;
  if (filters.category) appliedFilterCount++;
  if (filters.minPrice || filters.maxPrice) appliedFilterCount++;

  const renderResultText = () => {
    if (productsLoading) return 'Loading products...';
    if (productsError) return null;

    return (
      <>
        {filteredProducts.length > 0 && `${startIndex + 1}-${startIndex + productsOnPage.length} of `}
        <strong>{filteredProducts.length}</strong> results
        {selectedCategory && (
          <>
            {' '}in <strong>{selectedCategory.name}</strong>
          </>
        )}
      </>
    );
  };

  const renderProducts = () => {
    if (productsError) {
      return (
        <section className="infoBox">
          <p>Failed to load products. {productsError.message}</p>
          <button className="primaryBtn" onClick={productsApi.retry}>Try again</button>
        </section>
      );
    }

    if (productsLoading) {
      const loaders = [];
      for (let i = 0; i < PRODUCTS_PER_PAGE; i++) {
        loaders.push(
          <li key={i}>
            <ProductCardLoader />
          </li>
        );
      }
      return <ul className="productGrid">{loaders}</ul>;
    }

    if (filteredProducts.length === 0) {
      return (
        <section className="infoBox">
          <p>No products match these filters.</p>
          <button className="primaryBtn" onClick={clearFilters}>Clear filters</button>
        </section>
      );
    }

    return (
      <>
        <ul className="productGrid">
          {productsOnPage.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(pageNo) => updateFilters({ page: pageNo })}
        />
      </>
    );
  };

  return (
    <div className="listingPage">
      <aside className={showFilters ? 'filterSidebar show' : 'filterSidebar'}>
        <FilterPanel
          filters={filters}
          onFilterChange={updateFilters}
          onClearAll={clearFilters}
          categories={categories}
          categoriesLoading={categoriesApi.loading}
          categoriesError={categoriesApi.error}
          onRetryCategories={categoriesApi.retry}
          brands={brands}
          brandsLoading={productsLoading}
        />
      </aside>

      <section className="productsSection">
        <header className="productsHeader">
          <h1 className="pageTitle">Products</h1>
          <p>{renderResultText()}</p>
          <button className="secondaryBtn filterToggleBtn" onClick={() => setShowFilters(!showFilters)}>
            {showFilters ? 'Hide filters' : 'Filters' + (appliedFilterCount ? ` (${appliedFilterCount})` : '')}
          </button>
        </header>

        {renderProducts()}
      </section>
    </div>
  );
};

export default ProductList;
