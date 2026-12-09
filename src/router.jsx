import { createBrowserRouter, Link } from 'react-router';
import App from './App';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';

const NotFound = () => {
  return (
    <section className="infoBox">
      <h1>Page not found</h1>
      <Link to="/">Go to products</Link>
    </section>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <ProductList /> },
      { path: 'product/:id', element: <ProductDetail /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default router;
