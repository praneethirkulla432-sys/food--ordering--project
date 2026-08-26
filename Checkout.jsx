import React, { useState } from "react";
import "./Checkout.css";

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOrder = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.pincode
    ) {
      alert("Please fill all delivery details.");
      return;
    }

    alert("🎉 Order placed successfully!");
  };

  return (
    <div className="checkout-page">

      {/* Header */}
      <header className="checkout-header">
        <div className="checkout-logo">
          🍕 Food<span>Express</span>
        </div>

        <div className="checkout-heading">
          <h1>Checkout</h1>
          <p>Complete your order</p>
        </div>
      </header>

      <div className="checkout-container">

        {/* LEFT SIDE */}
        <div className="checkout-left">

          {/* Delivery Address */}
          <div className="checkout-card">
            <h2>📍 Delivery Address</h2>

            <form>

              <div className="input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <label>Delivery Address</label>
                <textarea
                  name="address"
                  placeholder="House No, Street, Area"
                  value={formData.address}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="two-inputs">

                <div className="input-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>

                <div className="input-group">
                  <label>Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    placeholder="Pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                  />
                </div>

              </div>

            </form>
          </div>

          {/* Payment */}
          <div className="checkout-card">

            <h2>💳 Payment Method</h2>

            <div className="payment-options">

              <label
                className={
                  paymentMethod === "card"
                    ? "payment-option selected"
                    : "payment-option"
                }
              >
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span>💳</span>

                <div>
                  <strong>Credit / Debit Card</strong>
                  <p>Pay securely using your card</p>
                </div>
              </label>

              <label
                className={
                  paymentMethod === "upi"
                    ? "payment-option selected"
                    : "payment-option"
                }
              >
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span>📱</span>

                <div>
                  <strong>UPI</strong>
                  <p>Google Pay, PhonePe, Paytm etc.</p>
                </div>
              </label>

              <label
                className={
                  paymentMethod === "cash"
                    ? "payment-option selected"
                    : "payment-option"
                }
              >
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span>💵</span>

                <div>
                  <strong>Cash on Delivery</strong>
                  <p>Pay when your order arrives</p>
                </div>
              </label>

            </div>

            {/* Card Details */}
            {paymentMethod === "card" && (
              <div className="card-details">

                <div className="input-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                  />
                </div>

                <div className="two-inputs">

                  <div className="input-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                    />
                  </div>

                  <div className="input-group">
                    <label>CVV</label>
                    <input
                      type="password"
                      placeholder="***"
                    />
                  </div>

                </div>

              </div>
            )}

            {/* UPI Details */}
            {paymentMethod === "upi" && (
              <div className="card-details">

                <div className="input-group">
                  <label>UPI ID</label>
                  <input
                    type="text"
                    placeholder="example@upi"
                  />
                </div>

              </div>
            )}

          </div>

          {/* Delivery Instructions */}
          <div className="checkout-card">

            <h2>📝 Delivery Instructions</h2>

            <textarea
              className="instructions"
              placeholder="Example: Leave the order at the door..."
            ></textarea>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="checkout-right">

          {/* Order Summary */}
          <div className="order-summary">

            <h2>Order Summary</h2>

            <div className="summary-item">
              <span>🍗 Chicken Biryani × 1</span>
              <strong>₹220</strong>
            </div>

            <div className="summary-item">
              <span>🍛 Paneer Butter Masala × 2</span>
              <strong>₹360</strong>
            </div>

            <div className="summary-item">
              <span>🫓 Garlic Naan × 2</span>
              <strong>₹120</strong>
            </div>

            <hr />

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹700</span>
            </div>

            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>₹40</span>
            </div>

            <div className="summary-row">
              <span>Tax (5%)</span>
              <span>₹35</span>
            </div>

            <hr />

            <div className="total-row">
              <span>Total</span>
              <strong>₹775</strong>
            </div>

            <button
              className="place-order-btn"
              onClick={handleOrder}
            >
              Place Order ₹775
            </button>

            <p className="secure-text">
              🔒 Your payment information is secure
            </p>

          </div>

          {/* Estimated Delivery */}
          <div className="delivery-card">

            <div className="delivery-icon">🛵</div>

            <div>
              <h3>Estimated Delivery</h3>
              <p>30 - 40 minutes</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Checkout;