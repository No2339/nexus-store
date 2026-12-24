
function Cart({ cartItems, onRemove, onIncrease, onDecrease }) {

 const totalPrice = cartItems.reduce(
  (total, item) =>
    total +
    item.price * (1 - item.discountPercentage / 100) * item.quantity,
  0
);

  return (
    <div className="cart-page">

      <div className="cart-header">
        <div>
          <p className="section-label">YOUR SHOPPING</p>
          <h1>Shopping Cart</h1>
        </div>

        <span className="cart-items-count">
          {cartItems.reduce((total, item) => total + item.quantity, 0)} Items
        </span>
      </div>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
        </div>

      ) : (

        <div className="cart-layout">

          <div className="cart-products">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.thumbnail}
                  alt={item.title}
                />

                <div className="cart-item-info">

                  <h3>{item.title}</h3>

              
<div className="product-pricing">

  <div className="price-badge">
    -{item.discountPercentage}% OFF
  </div>

  <div className="price-values">
    <h2>
      ${(item.price * (1 - item.discountPercentage / 100)).toFixed(2)}
    </h2>

    <del>${item.price}</del>
  </div>

  <p className="price-saving">
    You save: ${(item.price * item.discountPercentage / 100).toFixed(2)}
  </p>

</div>


                  <div className="quantity-controls">

                    <button onClick={() => onDecrease(item.id)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => onIncrease(item.id)}>
                      +
                    </button>

                  </div>

                </div>

                <div className="cart-item-actions">

                  <strong>
                     {(item.price * (1 - item.discountPercentage / 100)).toFixed(2)* item.quantity}$

                  </strong>

                  <button
                    className="remove-button"
                    onClick={() => onRemove(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Products</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="summary-row">
              <span>Total Quantity</span>
              <span>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total Price</span>
              <strong>{totalPrice.toFixed(2)}$</strong>
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;
