
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios  from 'axios';
import { Link } from 'react-router-dom';
function ProductDetails({ onAdd }) {
  const { id } = useParams();
const [relatedProducts, setRelatedProducts] = useState([]);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
   async function fetchProduct() {

      setLoading(true);
  setError('');
  try {
    const response = await axios.get(
      `https://dummyjson.com/products/${id}`
    );

    setProduct(response.data);


    try {
      const relatedResponse = await axios.get(
        `https://dummyjson.com/products/category/${response.data.category}`
      );

      const filteredProducts = relatedResponse.data.products
        .filter(item => item.id !== response.data.id)
        .slice(0, 10);

      setRelatedProducts(filteredProducts);

    } catch (err) {
      console.log('Failed to load related products');
    }

  } catch (err) {
    setError('Failed to load product');
  } finally {
    setLoading(false);
  }
}

    

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Product not found</p>;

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
    <h2>
      ${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
    </h2>

    <del>${product.price}</del>
  </div>

  <p className="price-saving">
    You save: ${(product.price * product.discountPercentage / 100).toFixed(2)}
  </p>

</div>
        <h2> Brand:{product.brand}</h2>
<p>stock:{product.stock}</p>
<p>discount:{product.discountPercentage}</p>
<div className={`stock-status ${
  product.stock === 0
    ? 'out-of-stock'
    : product.stock <= 10
    ? 'low-stock'
    : 'in-stock'
}`}>
  <span className="stock-dot"></span>

  <span>
    {product.stock === 0
      ? 'Out of Stock'
      : product.stock <= 10
      ? `Only ${product.stock} left`
      : `In Stock - ${product.stock} available`}
  </span>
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


<div className="reviews-section">
  <h2>Customer Reviews</h2>

  {product.reviews.map((review, index) => (
    <div className="review-card" key={index}>

      <div className="review-header">
        <h3>{review.reviewerName}</h3>
        <span>★ {review.rating}/5</span>
      </div>

      <p className="review-comment">
        {review.comment}
      </p>

      <p className="review-date">
        {new Date(review.date).toLocaleDateString('en-GB')}
      </p>

    </div>
  ))}
</div>

<p>
  Code:{product.sku}
</p>


<div>
  <p>Width: {product.dimensions.width}</p>
  <p>Height: {product.dimensions.height}</p>

</div>


        <button onClick={() => onAdd(product)}>
          Add to Cart
        </button>
      </div>
    </div>
     <div className="related-products">
      <h2>Related Products</h2>

      <div className="related-products-grid">
       {relatedProducts.map((item) => (
  <div className="related-product-card" key={item.id}>
    <Link to={`/products/${item.id}`} className="related-product-link">
      <img src={item.thumbnail} alt={item.title} />
      <h3>{item.title}</h3>
      <p>${item.price}</p>
    </Link>
  </div>
))}
      </div>
    </div>
</>
    
  );
}

export default ProductDetails;
