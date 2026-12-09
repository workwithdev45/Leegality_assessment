import { Link } from 'react-router';
import Rating from './Rating';
import { formatPrice } from '../utils';

const ProductCard = ({ product }) => {
  return (
    <article className="productCard">
      <Link to={`/product/${product.id}`} className="productLink">
        <figure className="productImg">
          <img src={product.thumbnail} alt={product.title} loading="lazy" />
        </figure>

        <div className="productInfo">
          <h3 className="productName">{product.title}</h3>
          {product.brand && <p className="productBrand">{product.brand}</p>}
          <Rating rating={product.rating} />
          <p className="productPrice">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </article>
  );
};

export const ProductCardLoader = () => {
  return (
    <div className="productCard loading">
      <div className="productImg" />
      <div className="productInfo">
        <div className="placeholderLine" />
        <div className="placeholderLine short" />
        <div className="placeholderLine shorter" />
      </div>
    </div>
  );
};

export default ProductCard;
