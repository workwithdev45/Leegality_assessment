import { useSearchParams } from 'react-router';

// url param name for each filter
const PARAM_NAMES = {
  category: 'category',
  minPrice: 'min',
  maxPrice: 'max',
  brands: 'brand',
  page: 'page',
};

// filters are keeping in the url (?category=..&brand=..) and not in useState.
// so when user open a product and come back the same filters will be there only.
// page refresh and sharing the link also will keep them
const useFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('min') || '',
    maxPrice: searchParams.get('max') || '',
    brands: searchParams.getAll('brand'),
    page: Number(searchParams.get('page')) || 1,
  };

  const updateFilters = (newValues) => {
    // using callback here so we get latest url always.
    // price input is calling this after some delay that is why
    setSearchParams((currentParams) => {
      const params = new URLSearchParams(currentParams);

      Object.keys(newValues).forEach((key) => {
        const paramName = PARAM_NAMES[key];
        const newValue = newValues[key];
        params.delete(paramName);

        if (Array.isArray(newValue)) {
          newValue.forEach((item) => params.append(paramName, item));
        } else if (newValue) {
          params.set(paramName, newValue);
        }
      });

      // any filter is changing means page should go back to 1
      if (newValues.page === undefined) {
        params.delete('page');
      }

      return params;
    }, { replace: true });
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  return { filters, updateFilters, clearFilters };
};

export default useFilters;
