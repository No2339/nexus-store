import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

const PAGE_SIZE = 24;

function Products({ onAdd }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError('');

      try {
        const response = await axios.get(
          'https://dummyjson.com/products?limit=0',
          { signal: controller.signal }
        );
        setProducts(response.data.products || []);
      } catch (err) {
        if (err.code !== 'ERR_CANCELED') {
          setError('Failed to load products. Check your connection and try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();
    return () => controller.abort();
  }, [reloadKey]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, selectedCategory]);

  const categories = [
    'all',
    ...new Set(products.map((product) => product.category)),
  ];

  const normalizedSearch = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const searchableText = [product.title, product.brand, product.category]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    const matchesSearch = searchableText.includes(normalizedSearch);
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  if (loading) {
    return <p className="loading-message">Loading products...</p>;
  }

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
          type="search"
          aria-label="Search products"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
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
        <>
          <div className="products-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={onAdd} />
            ))}
          </div>

          {hasMore && (
            <div className="load-more-wrapper">
              <button
                type="button"
                className="load-more-button"
                onClick={() =>
                  setVisibleCount((count) => count + PAGE_SIZE)
                }
              >
                Load More ({filteredProducts.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Products;
