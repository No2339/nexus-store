import { useEffect, useState } from 'react';
import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import Cart from './Cart';
import ProductDetails from './ProductDetails';
import Products from './Products';

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('cartItems') || '[]');

    if (!Array.isArray(saved)) return [];

    return saved
      .filter(
        (item) =>
          item &&
          Number.isFinite(item.id) &&
          Number.isFinite(item.price) &&
          Number.isFinite(item.quantity) &&
          item.quantity > 0
      )
      .map((item) => ({
        id: item.id,
        title: item.title || 'Product',
        thumbnail: item.thumbnail || '',
        price: item.price,
        discountPercentage: item.discountPercentage || 0,
        stock: Number.isFinite(item.stock) ? item.stock : undefined,
        quantity:
          Number.isFinite(item.stock) && item.stock > 0
            ? Math.min(item.quantity, item.stock)
            : item.quantity,
      }))
      .filter((item) => item.stock === undefined || item.stock > 0);
  } catch {
    return [];
  }
}

function App() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  function handleAdd(product) {
    if (product.stock === 0) return;

    setCartItems((prevItems) => {
      const existingProduct = prevItems.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                stock: product.stock ?? item.stock,
                quantity: Math.min(
                  item.quantity + 1,
                  product.stock ?? item.stock ?? item.quantity + 1
                ),
              }
            : item
        );
      }

      return [
        ...prevItems,
        {
          id: product.id,
          title: product.title,
          thumbnail: product.thumbnail,
          price: product.price,
          discountPercentage: product.discountPercentage || 0,
          stock: product.stock,
          quantity: 1,
        },
      ];
    });
  }

  function increaseQuantity(productId) {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: Math.min(
                item.quantity + 1,
                item.stock ?? item.quantity + 1
              ),
            }
          : item
      )
    );
  }

  function decreaseQuantity(productId) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemove(productId) {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  }

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
          NEXUS<span>.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart" className="cart-link">
            Cart <span className="cart-count">{totalItems}</span>
          </Link>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="home-page">
              <div className="hero-content">
                <p className="hero-label">WELCOME TO NEXUS STORE</p>
                <h1>
                  Discover Your
                  <span> Perfect Style.</span>
                </h1>
                <p className="hero-description">
                  Explore our amazing collection of products and find everything
                  you need in one place.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  className="hero-button"
                >
                  Explore Products
                </button>
              </div>
            </div>
          }
        />

        <Route path="/products" element={<Products onAdd={handleAdd} />} />
        <Route
          path="/products/:id"
          element={<ProductDetails onAdd={handleAdd} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              onRemove={handleRemove}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
            />
          }
        />
        <Route
          path="*"
          element={
            <div className="no-products">
              <h1>Page not found</h1>
              <p>The page you are looking for does not exist.</p>
              <Link to="/products" className="hero-button">
                Browse Products
              </Link>
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default App;
