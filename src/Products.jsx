
import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

function Products({ onAdd }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get(
          'https://dummyjson.com/products'
        );

        setProducts(response.data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    console.log('response.data');

    fetchProducts();
  }, []);

  const categories = [
    'all',
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return <p className="loading-message">Loading products...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <p className="section-label">OUR COLLECTION</p>
          <h1>Explore Products</h1>
          <p className="products-description">
            Discover amazing products selected for you.
          </p>
        </div>

        <span className="products-count">
          {filteredProducts.length} Products
        </span>
      </div>

      <div className="products-filters">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === 'all' ? 'All Categories' : category}
            </option>
          ))}
        </select>

      </div>

      {filteredProducts.length === 0 ? (

        <div className="no-products">
          <h2>No products found</h2>
          <p>Try another search or category.</p>
        </div>

      ) : (

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
            />
          ))}
        </div>

      )}

    </div>
  );
}

export default Products;
