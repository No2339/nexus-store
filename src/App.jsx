
import { useState , useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import ProductDetails from './ProductDetails';
import Cart from './Cart';
import Products from './Products';

function App() {
  const navigate = useNavigate();

const [cartItems, setCartItems] = useState(() => {
  const savedCart = localStorage.getItem('cartItems');

  return savedCart ? JSON.parse(savedCart) : [];

  
})
useEffect(() => {
  localStorage.setItem('cartItems', JSON.stringify(cartItems));
}, [cartItems]);

  // Add Product
  function handleAdd(product) {
    setCartItems((prevItems) => {
      
      const existingProduct = prevItems.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { ...product, quantity: 1 }];
    });
  }

  // Increase Quantity
  function increaseQuantity(productId) {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // Decrease Quantity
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

  // Remove Product
  function handleRemove(productId) {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  }

  // Total Cart Quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      {/* Navbar */}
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

      {/* Pages */}
      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={
            <div className="home-page">
              <div className="hero-content">
                <p className="hero-label">
                  WELCOME TO NEXUS STORE
                </p>

                <h1>
                  Discover Your
                  <span> Perfect Style.</span>
                </h1>

                <p className="hero-description">
                  Explore our amazing collection of products
                  and find everything you need in one place.
                </p>

                <button
                  onClick={() => navigate('/products')}
                  className="hero-button"
                >
                  Explore Products
                </button>
              </div>
            </div>
          }
        />

        {/* Products Page */}
        <Route
          path="/products"
          element={<Products onAdd={handleAdd} />}
        />

        {/* Cart Page */}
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
  path="/products/:id"
  element={<ProductDetails onAdd={handleAdd} />}
/>

      </Routes>
    </>
  );
}

export default App;
