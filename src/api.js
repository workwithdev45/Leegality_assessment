const BASE_URL = 'https://dummyjson.com';
const LIST_FIELDS = 'title,price,rating,thumbnail,brand,category';

// api is giving price in dollars. we are showing in rupees so converting with fixed rate
const USD_TO_INR = 85;

const toRupees = (product) => {
  return { ...product, price: Math.round(product.price * USD_TO_INR) };
};

// storing the api response here only so same api is not calling again and again.
// like when coming back from detail page
const responseCache = {};

const fetchData = async (url, signal) => {
  if (responseCache[url]) {
    return responseCache[url];
  }

  const response = await fetch(BASE_URL + url, { signal });

  if (!response.ok) {
    const error = new Error(response.status === 404 ? 'Not found' : 'Request failed with status ' + response.status);
    error.status = response.status;
    throw error;
  }

  const result = await response.json();
  responseCache[url] = result;
  return result;
};

export const fetchProducts = async (category, signal) => {
  let url = `/products?limit=0&select=${LIST_FIELDS}`;

  if (category) {
    url = `/products/category/${category}?limit=0&select=${LIST_FIELDS}`;
  }

  const result = await fetchData(url, signal);
  return result.products.map(toRupees);
};

export const fetchCategories = (signal) => fetchData('/products/categories', signal);

export const fetchProductById = async (id, signal) => {
  const product = await fetchData(`/products/${id}`, signal);
  return toRupees(product);
};
