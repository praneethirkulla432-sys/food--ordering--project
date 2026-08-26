import React, { useState } from "react";
import "./ShoppingCart.css";

const ShoppingCart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Chicken Biryani",
      restaurant: "Paradise Restaurant",
      price: 220,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 2,
      name: "Paneer Butter Masala",
      restaurant: "Food Palace",
      price: 180,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 3,
      name: "Garlic Naan",
      restaurant: "Food Palace",
      price: 60,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80",
    },
  ]);

  // Increase quantity
  const increaseQuantity = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 0 ? 40 : 0;
  const tax = subtotal * 0.05;
  const total = subtotal + deliveryFee + tax;

  return (
    <div className="cart-page">

      {/* Header */}
      <header className="cart-header">
        <div className="logo">
          🍕 Food<span>Express</span>
        </div>

        <div className="cart-title">
          <h1>Shopping Cart</h1>
          <p>{cartItems.length} items in your cart</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="cart-container">

        {/* Cart Items */}
        <div className="cart-items-section">

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-icon">🛒</div>
              <h2>Your cart is empty</h2>
              <p>Add some delicious food to continue.</p>

              <button
                className="browse-btn"
                onClick={() => alert("Browse restaurants")}
              >
                Browse Restaurants
              </button>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>

                  {/* Food Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="food-image"
                  />

                  {/* Food Details */}
                  <div className="food-details">
                    <h2>{item.name}</h2>

                    <p className="restaurant">
                      🏪 {item.restaurant}
                    </p>

                    <p className="price">
                      ₹{item.price}
                    </p>
                  </div>

                  {/* Quantity */}
                  <div className="quantity-section">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="quantity-btn"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="quantity-btn"
                    >
                      +
                    </button>

                  </div>

                  {/* Item Total */}
                  <div className="item-total">
                    ₹{item.price * item.quantity}
                  </div>

                  {/* Delete */}
                  <button
                    className="delete-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    🗑️
                  </button>

                </div>
              ))}

              {/* Continue Shopping */}
              <button
                className="continue-btn"
                onClick={() => alert("Continue shopping")}
              >
                ← Continue Shopping
              </button>
            </>
          )}

        </div>

        {/* Order Summary */}
        {cartItems.length > 0 && (
          <div className="order-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Tax (5%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            {/* Coupon */}
            <div className="coupon-section">
              <input
                type="text"
                placeholder="Enter coupon code"
              />

              <button
                onClick={() => alert("Coupon applied")}
              >
                Apply
              </button>
            </div>

            {/* Checkout */}
            <button
              className="checkout-btn"
              onClick={() => alert("Proceeding to checkout")}
            >
              Proceed to Checkout →
            </button>

            <p className="secure-payment">
              🔒 Secure & safe payment
            </p>

          </div>
        )}

      </div>
    </div>
  );
};

export default ShoppingCart;