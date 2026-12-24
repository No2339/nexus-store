import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { formatPrice, getDiscountedPrice, getSavings } from './utils/price';

function ProductDetails({ onAdd }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [relatedError, setRelatedError] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      setLoading(true);
      setError('');
      setRelatedError('');
      setProduct(null);
      setRelatedProducts([]);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      try {
        const response = await axios.get(
          `https://dummyjson.com/products/${id}`,
          { signal: controller.signal }
        );

        setProduct(response.data);

        try {
          const relatedResponse = await axios.get(
            `https://dummyjson.com/products/category/${encodeURIComponent(
              response.data.category
            )}?limit=0`,
            { signal: controller.signal }
          );

          const filteredProducts = (relatedResponse.data.products || [])
            .filter((item) => item.id !== response.data.id)
            .slice(0, 10);

          setRelatedProducts(filteredProducts);
        } catch (relatedErr) {
          if (relatedErr.code !== 'ERR_CANCELED') {
            setRelatedError('Related products could not be loaded.');
          }
        }
      } catch (err) {
        if (err.code === 'ERR_CANCELED') return;

        setError(
          err.response?.status === 404
            ? 'Product not found.'
            : 'Failed to load product. Check your connection and try again.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();
    return () => controller.abort();
  }, [id, reloadKey]);

  if (loading) return <p className="loading-message">Loading product...</p>;

  if (error) {
    return (
      <div className="error-message">
        <p>{error}</p>
        <button
          type="button"
          className="retry-button"
          onClick={() => setReloadKey((key) => key + 1)}
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!product) return <p className="error-message">Product not found.</p>;

  const isOutOfStock = product.stock === 0;
  const stockClass = isOutOfStock
    ? 'out-of-stock'
    : product.stock <= 10
      ? 'low-stock'
      : 'in-stock';

  const stockText = isOutOfStock
    ? 'Out of Stock'
    : product.stock <= 10
      ? `Only ${product.stock} left`
      : `In Stock - ${product.stock} available`;

  return (
    <>
      <div className="product-details">
        <img src={product.thumbnail} alt={product.title} />

        <div>
          <p>{product.category}</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p>Rating: {product.rating}</p>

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

          {product.brand && <p><strong>Brand:</strong> {product.brand}</p>}
          <p><strong>SKU:</strong> {product.sku}</p>
          {product.dimensions && (
            <p>
              <strong>Dimensions:</strong> {product.dimensions.width} ×{' '}
              {product.dimensions.height} × {product.dimensions.depth}
            </p>
          )}

          <div className={`stock-status ${stockClass}`}>
            <span className="stock-dot" />
            <span>{stockText}</span>
          </div>

          <div className="product-policies">
            <div className="policy-item">
              <h3>Shipping</h3>
              <p>{product.shippingInformation}</p>
            </div>
            <div className="policy-item">
              <h3>Warranty</h3>
              <p>{product.warrantyInformation}</p>
            </div>
            <div className="policy-item">
              <h3>Returns</h3>
              <p>{product.returnPolicy}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAdd(product)}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {product.reviews?.length > 0 && (
            <section className="reviews-section">
              <h2>Customer Reviews</h2>

              {product.reviews.map((review, index) => (
                <article
                  className="review-card"
                  key={`${review.reviewerEmail || review.reviewerName}-${index}`}
                >
                  <div className="review-header">
                    <h3>{review.reviewerName}</h3>
                    <span>★ {review.rating}/5</span>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                  <p className="review-date">
                    {new Date(review.date).toLocaleDateString('en-GB')}
                  </p>
                </article>
              ))}
            </section>
          )}
        </div>
      </div>

      <section className="related-products">
        <h2>Related Products</h2>

        {relatedError ? (
          <p className="error-message">{relatedError}</p>
        ) : relatedProducts.length === 0 ? (
          <p>No related products found.</p>
        ) : (
          <div className="related-products-grid">
            {relatedProducts.map((item) => (
              <article className="related-product-card" key={item.id}>
                <Link
                  to={`/products/${item.id}`}
                  className="related-product-link"
                >
                  <img src={item.thumbnail} alt={item.title} loading="lazy" />
                  <h3>{item.title}</h3>
                  <p>{formatPrice(getDiscountedPrice(item))}</p>
                  {item.discountPercentage > 0 && (
                    <del>{formatPrice(item.price)}</del>
                  )}
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default ProductDetails;
