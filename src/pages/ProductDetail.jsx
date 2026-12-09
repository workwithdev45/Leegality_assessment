import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { fetchProductById } from '../api';
import useFetch from '../hooks/useFetch';
import Rating from '../components/Rating';
import { formatPrice, getCategoryName } from '../utils';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, loading, error, retry } = useFetch(
    (signal) => fetchProductById(id, signal),
    [id]
  );

  useEffect(() => {
    setSelectedImage(0);
    window.scrollTo(0, 0);
  }, [id]);

  // going back in history so listing page opens with same url and same filters.
  // key is "default" when page is opened directly from link so then going to home
  const goBack = () => {
    if (location.key === 'default') {
      navigate('/');
    } else {
      navigate(-1);
    }
  };

  const backButton = (
    <button className="backBtn" onClick={goBack}>
      Back to results
    </button>
  );

  if (loading) {
    return (
      <>
        {backButton}
        <article className="productDetail loading">
          <section className="imageGallery">
            <figure className="mainImage" />
          </section>
          <section className="detailContent">
            <div className="placeholderLine" />
            <div className="placeholderLine short" />
            <div className="placeholderLine shorter" />
          </section>
        </article>
      </>
    );
  }

  if (error) {
    return (
      <>
        {backButton}
        <section className="infoBox">
          {error.status === 404 ? (
            <p>Product not found.</p>
          ) : (
            <>
              <p>Failed to load product. {error.message}</p>
              <button className="primaryBtn" onClick={retry}>Try again</button>
            </>
          )}
        </section>
      </>
    );
  }

  const images = product.images && product.images.length > 0 ? product.images : [product.thumbnail];

  // api is giving only discounted price so original price we are calculating from discount %
  let originalPrice = null;
  if (product.discountPercentage) {
    originalPrice = product.price / (1 - product.discountPercentage / 100);
  }

  return (
    <>
      {backButton}

      <article className="productDetail">
        <section className="imageGallery">
          <figure className="mainImage">
            <img src={images[selectedImage]} alt={product.title} />
          </figure>

          {images.length > 1 && (
            <ul className="thumbnailList">
              {images.map((image, index) => (
                <li key={image}>
                  <button
                    className={index === selectedImage ? 'active' : ''}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={image} alt={product.title + ' ' + (index + 1)} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="detailContent">
          <header>
            {product.brand && <p className="detailBrand">{product.brand}</p>}
            <h1>{product.title}</h1>
            <Rating rating={product.rating} size="large" />
          </header>

          <div className="priceBox">
            {product.discountPercentage > 0 && (
              <span className="discountTag">-{Math.round(product.discountPercentage)}%</span>
            )}
            <span className="currentPrice">{formatPrice(product.price)}</span>
            {originalPrice && <span className="oldPrice">{formatPrice(originalPrice)}</span>}
          </div>

          <p className="productDescription">{product.description}</p>

          <table className="infoTable">
            <tbody>
              <tr>
                <th>Brand</th>
                <td>{product.brand || '-'}</td>
              </tr>
              <tr>
                <th>Category</th>
                <td>
                  <Link to={'/?category=' + product.category}>{getCategoryName(product.category)}</Link>
                </td>
              </tr>
              {product.availabilityStatus && (
                <tr>
                  <th>Availability</th>
                  <td>{product.availabilityStatus}</td>
                </tr>
              )}
              {product.warrantyInformation && (
                <tr>
                  <th>Warranty</th>
                  <td>{product.warrantyInformation}</td>
                </tr>
              )}
              {product.shippingInformation && (
                <tr>
                  <th>Shipping</th>
                  <td>{product.shippingInformation}</td>
                </tr>
              )}
              {product.returnPolicy && (
                <tr>
                  <th>Returns</th>
                  <td>{product.returnPolicy}</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </article>
    </>
  );
};

export default ProductDetail;
