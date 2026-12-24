
import { Link } from 'react-router-dom';

function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img
          src={product.thumbnail}
          alt={product.title}
        />

        <span className="product-category">
          {product.category}
        </span>
      </div>

      <div className="product-info">

<h2>
  <Link to={`/products/${product.id}`}>
    {product.title}
  </Link>
</h2> 
        <div className="product-rating">
          <span>★</span>
          <span>{product.rating}</span>
        </div>

        <div className="product-bottom">

         
<div className="product-pricing">

  <div className="price-badge">
    -{product.discountPercentage}% OFF
  </div>

  <div className="price-values">
    <h2>
      ${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
    </h2>

    <del>${product.price}</del>
  </div>

  <p className="price-saving">
    You save: ${(product.price * product.discountPercentage / 100).toFixed(2)}
  </p>

</div>


          <button onClick={() => onAdd(product)}>
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;
