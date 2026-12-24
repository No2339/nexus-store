import { formatPrice, getDiscountedPrice, getSavings } from './utils/price';

function Cart({ cartItems, onRemove, onIncrease, onDecrease }) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + getDiscountedPrice(item) * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div>
          <p className="section-label">YOUR SHOPPING</p>
          <h1>Shopping Cart</h1>
        </div>

        <span className="cart-items-count">{totalQuantity} Items</span>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven&apos;t added anything yet.</p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-products">
            {cartItems.map((item) => {
              const reachedStockLimit =
                Number.isFinite(item.stock) && item.quantity >= item.stock;

              return (
                <article className="cart-item" key={item.id}>
                  <img src={item.thumbnail} alt={item.title} loading="lazy" />

                  <div className="cart-item-info">
                    <h3>{item.title}</h3>

                    <div className="product-pricing">
                      <div className="price-badge">
                        -{item.discountPercentage}% OFF
                      </div>

                      <div className="price-values">
                        <strong className="current-price">
                          {formatPrice(getDiscountedPrice(item))}
                        </strong>
                        <del>{formatPrice(item.price)}</del>
                      </div>

                      <p className="price-saving">
                        You save: {formatPrice(getSavings(item))}
                      </p>
                    </div>

                    <div className="quantity-controls">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.title}`}
                        onClick={() => onDecrease(item.id)}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.title}`}
                        onClick={() => onIncrease(item.id)}
                        disabled={reachedStockLimit}
                        title={
                          reachedStockLimit
                            ? 'Maximum available stock reached'
                            : undefined
                        }
                      >
                        +
                      </button>
                    </div>

                    {reachedStockLimit && (
                      <p className="stock-limit-message">
                        Maximum available stock reached
                      </p>
                    )}
                  </div>

                  <div className="cart-item-actions">
                    <strong>
                      {formatPrice(getDiscountedPrice(item) * item.quantity)}
                    </strong>

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Products</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="summary-row">
              <span>Total Quantity</span>
              <span>{totalQuantity}</span>
            </div>

            <div className="summary-divider" />

            <div className="summary-total">
              <span>Total Price</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;
