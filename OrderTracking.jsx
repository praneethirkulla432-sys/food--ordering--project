import React, { useState } from "react";
import "./OrderTracking.css";

const OrderTracking = () => {
  const [orderStatus, setOrderStatus] = useState(2);

  const statuses = [
    {
      title: "Order Placed",
      description: "Your order has been placed successfully",
      icon: "✓",
    },
    {
      title: "Preparing Food",
      description: "The restaurant is preparing your food",
      icon: "👨‍🍳",
    },
    {
      title: "Out for Delivery",
      description: "Your delivery partner is on the way",
      icon: "🛵",
    },
    {
      title: "Delivered",
      description: "Your order has been delivered",
      icon: "🏠",
    },
  ];

  const handleNextStatus = () => {
    if (orderStatus < statuses.length - 1) {
      setOrderStatus(orderStatus + 1);
    }
  };

  return (
    <div className="tracking-page">

      {/* Header */}
      <header className="tracking-header">
        <div className="tracking-logo">
          🍕 Food<span>Express</span>
        </div>

        <div className="tracking-heading">
          <h1>Order Tracking</h1>
          <p>Track your food delivery</p>
        </div>
      </header>

      {/* Main Container */}
      <div className="tracking-container">

        {/* LEFT SECTION */}
        <div className="tracking-left">

          {/* Delivery Status */}
          <div className="tracking-card">

            <div className="order-top">

              <div>
                <h2>Order #FE20260826</h2>
                <p>Placed on August 26, 2026</p>
              </div>

              <span className="status-badge">
                {statuses[orderStatus].title}
              </span>

            </div>

            {/* Estimated Delivery */}
            <div className="estimated-delivery">

              <div className="delivery-icon">
                🛵
              </div>

              <div>
                <p>Estimated Delivery</p>
                <h2>
                  {orderStatus === 3
                    ? "Delivered"
                    : "30 - 40 minutes"}
                </h2>
              </div>

            </div>

            {/* Progress */}
            <div className="progress-container">

              {statuses.map((status, index) => (
                <div
                  className="progress-step"
                  key={index}
                >

                  <div
                    className={
                      index <= orderStatus
                        ? "step-circle active"
                        : "step-circle"
                    }
                  >
                    {index <= orderStatus
                      ? status.icon
                      : index + 1}
                  </div>

                  <div className="step-content">
                    <h3>{status.title}</h3>
                    <p>{status.description}</p>
                  </div>

                  {index < statuses.length - 1 && (
                    <div
                      className={
                        index < orderStatus
                          ? "progress-line active"
                          : "progress-line"
                      }
                    ></div>
                  )}

                </div>
              ))}

            </div>

            {/* Demo Button */}
            {orderStatus < 3 && (
              <button
                className="next-status-btn"
                onClick={handleNextStatus}
              >
                Simulate Next Status →
              </button>
            )}

          </div>

          {/* Delivery Partner */}
          {orderStatus >= 2 && orderStatus < 3 && (
            <div className="tracking-card partner-card">

              <h2>🛵 Your Delivery Partner</h2>

              <div className="partner-details">

                <div className="partner-photo">
                  👨
                </div>

                <div className="partner-info">
                  <h3>Rahul Kumar</h3>
                  <p>⭐ 4.8 Rating</p>
                  <p>Honda Activa • TS 09 AB 1234</p>
                </div>

                <button
                  className="call-btn"
                  onClick={() =>
                    alert("Calling delivery partner...")
                  }
                >
                  📞 Call
                </button>

              </div>

            </div>
          )}

          {/* Map */}
          <div className="tracking-card">

            <h2>📍 Delivery Location</h2>

            <div className="map-box">

              <div className="map-road road-one"></div>
              <div className="map-road road-two"></div>

              <div className="restaurant-pin">
                🏪
              </div>

              <div className="delivery-pin">
                🛵
              </div>

              <div className="home-pin">
                🏠
              </div>

              <div className="map-label restaurant-label">
                Restaurant
              </div>

              <div className="map-label home-label">
                Your Location
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="tracking-right">

          {/* Order Summary */}
          <div className="summary-card">

            <h2>Order Summary</h2>

            <div className="summary-item">
              <div>
                <strong>Chicken Biryani</strong>
                <p>Quantity: 1</p>
              </div>

              <span>₹220</span>
            </div>

            <div className="summary-item">
              <div>
                <strong>Paneer Butter Masala</strong>
                <p>Quantity: 2</p>
              </div>

              <span>₹360</span>
            </div>

            <div className="summary-item">
              <div>
                <strong>Garlic Naan</strong>
                <p>Quantity: 2</p>
              </div>

              <span>₹120</span>
            </div>

            <hr />

            <div className="price-row">
              <span>Subtotal</span>
              <span>₹700</span>
            </div>

            <div className="price-row">
              <span>Delivery Fee</span>
              <span>₹40</span>
            </div>

            <div className="price-row">
              <span>Tax</span>
              <span>₹35</span>
            </div>

            <hr />

            <div className="total-row">
              <strong>Total</strong>
              <strong>₹775</strong>
            </div>

          </div>

          {/* Restaurant */}
          <div className="restaurant-card">

            <div className="restaurant-icon">
              🍽️
            </div>

            <div>
              <h3>Paradise Restaurant</h3>
              <p>Hyderabadi Cuisine</p>
              <span>⭐ 4.5</span>
            </div>

          </div>

          {/* Help */}
          <div className="help-card">

            <h3>Need Help?</h3>

            <p>
              Having an issue with your order?
            </p>

            <button
              onClick={() =>
                alert("Customer support opened")
              }
            >
              Contact Support
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default OrderTracking;