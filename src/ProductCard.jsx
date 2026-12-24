import { Link } from 'react-router-dom';
import { formatPrice, getDiscountedPrice, getSavings } from './utils/price';

function ProductCard({ product, onAdd }) {
  const isOutOfStock = product.stock === 0;

  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
        />
        <span className="product-category">{product.category}</span>
      </div>

      <div className="product-info">
        <h2>
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h2>

        <div className="product-rating">
          <span aria-hidden="true">★</span>
          <span>{product.rating}</span>
        </div>

        <div className="product-bottom">
          <div className="product-pricing">
            <div className="price-badge">
              -{product.discountPercentage}% OFF
            </div>

            <div className="price-values">
              <strong className="current-price">
                {formatPrice(getDiscountedPrice(product))}
              </strong>
              <del>{formatPrice(product.price)}</del>
            </div>

            <p className="price-saving">
              You save: {formatPrice(getSavings(product))}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onAdd(product)}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
