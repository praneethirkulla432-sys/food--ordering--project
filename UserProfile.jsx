import React, { useState } from "react";
import "./UserProfile.css";

const UserProfile = () => {
  const [activeSection, setActiveSection] = useState("profile");

  const [user, setUser] = useState({
    name: "Praneeth Sagar",
    email: "praneeth@example.com",
    phone: "+91 98765 43210",
  });

  const [editing, setEditing] = useState(false);

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      address: "H.No 12-34, Main Road",
      city: "Hyderabad",
      pincode: "500001",
    },
    {
      id: 2,
      type: "College",
      address: "University Road, Campus",
      city: "Hyderabad",
      pincode: "500032",
    },
  ]);

  const orders = [
    {
      id: "#FE20260826",
      restaurant: "Paradise Restaurant",
      items: "Chicken Biryani, Garlic Naan",
      amount: 420,
      status: "Delivered",
      date: "26 Aug 2026",
    },
    {
      id: "#FE20260820",
      restaurant: "Food Palace",
      items: "Paneer Butter Masala, Naan",
      amount: 360,
      status: "Delivered",
      date: "20 Aug 2026",
    },
    {
      id: "#FE20260815",
      restaurant: "Spice Kitchen",
      items: "Veg Biryani, Coke",
      amount: 280,
      status: "Delivered",
      date: "15 Aug 2026",
    },
  ];

  const paymentMethods = [
    {
      id: 1,
      type: "Visa",
      number: "**** **** **** 4589",
      icon: "💳",
    },
    {
      id: 2,
      type: "UPI",
      number: "praneeth@upi",
      icon: "📱",
    },
  ];

  const handleUserChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const deleteAddress = (id) => {
    setAddresses(addresses.filter((address) => address.id !== id));
  };

  return (
    <div className="profile-page">

      {/* Header */}
      <header className="profile-header">

        <div className="profile-logo">
          🍕 Food<span>Express</span>
        </div>

        <div className="profile-heading">
          <h1>My Profile</h1>
          <p>Manage your account</p>
        </div>

      </header>

      {/* Main */}
      <div className="profile-container">

        {/* Sidebar */}
        <aside className="profile-sidebar">

          <div className="profile-user">

            <div className="profile-avatar">
              👤
            </div>

            <h2>{user.name}</h2>

            <p>{user.email}</p>

          </div>

          <nav className="profile-menu">

            <button
              className={
                activeSection === "profile"
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => setActiveSection("profile")}
            >
              👤
              <span>Personal Information</span>
            </button>

            <button
              className={
                activeSection === "orders"
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => setActiveSection("orders")}
            >
              📦
              <span>My Orders</span>
            </button>

            <button
              className={
                activeSection === "addresses"
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => setActiveSection("addresses")}
            >
              📍
              <span>Saved Addresses</span>
            </button>

            <button
              className={
                activeSection === "payments"
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => setActiveSection("payments")}
            >
              💳
              <span>Payment Methods</span>
            </button>

            <button
              className={
                activeSection === "settings"
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => setActiveSection("settings")}
            >
              ⚙️
              <span>Settings</span>
            </button>

          </nav>

          <button
            className="logout-btn"
            onClick={() => alert("Logged out successfully")}
          >
            🚪 Logout
          </button>

        </aside>

        {/* Content */}
        <main className="profile-content">

          {/* PERSONAL INFORMATION */}
          {activeSection === "profile" && (
            <div className="content-card">

              <div className="content-title">

                <div>
                  <h2>Personal Information</h2>
                  <p>Update your personal details</p>
                </div>

                <button
                  className="edit-btn"
                  onClick={() => setEditing(!editing)}
                >
                  {editing ? "Save" : "✏️ Edit"}
                </button>

              </div>

              <div className="large-avatar">
                👤
              </div>

              <div className="profile-form">

                <div className="form-group">
                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    value={user.name}
                    disabled={!editing}
                    onChange={handleUserChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>

                  <input
                    type="email"
                    name="email"
                    value={user.email}
                    disabled={!editing}
                    onChange={handleUserChange}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    name="phone"
                    value={user.phone}
                    disabled={!editing}
                    onChange={handleUserChange}
                  />
                </div>

              </div>

            </div>
          )}

          {/* ORDERS */}
          {activeSection === "orders" && (
            <div className="content-card">

              <div className="content-title">
                <div>
                  <h2>My Orders</h2>
                  <p>View your previous orders</p>
                </div>
              </div>

              <div className="orders-list">

                {orders.map((order) => (
                  <div className="order-card" key={order.id}>

                    <div className="order-icon">
                      🍽️
                    </div>

                    <div className="order-info">

                      <h3>{order.restaurant}</h3>

                      <p>{order.items}</p>

                      <small>
                        {order.id} • {order.date}
                      </small>

                    </div>

                    <div className="order-right">

                      <strong>₹{order.amount}</strong>

                      <span className="delivered">
                        ✓ {order.status}
                      </span>

                      <button
                        onClick={() =>
                          alert(`Viewing order ${order.id}`)
                        }
                      >
                        View Order
                      </button>

                    </div>

                  </div>
                ))}

              </div>

            </div>
          )}

          {/* ADDRESSES */}
          {activeSection === "addresses" && (
            <div className="content-card">

              <div className="content-title">

                <div>
                  <h2>Saved Addresses</h2>
                  <p>Manage your delivery addresses</p>
                </div>

                <button
                  className="add-btn"
                  onClick={() =>
                    alert("Add new address")
                  }
                >
                  + Add Address
                </button>

              </div>

              <div className="addresses-list">

                {addresses.map((address) => (
                  <div
                    className="address-card"
                    key={address.id}
                  >

                    <div className="address-icon">
                      📍
                    </div>

                    <div className="address-info">

                      <h3>{address.type}</h3>

                      <p>{address.address}</p>

                      <p>
                        {address.city} - {address.pincode}
                      </p>

                    </div>

                    <div className="address-actions">

                      <button
                        onClick={() =>
                          alert("Edit address")
                        }
                      >
                        ✏️
                      </button>

                      <button
                        onClick={() =>
                          deleteAddress(address.id)
                        }
                      >
                        🗑️
                      </button>

                    </div>

                  </div>
                ))}

              </div>

            </div>
          )}

          {/* PAYMENT METHODS */}
          {activeSection === "payments" && (
            <div className="content-card">

              <div className="content-title">

                <div>
                  <h2>Payment Methods</h2>
                  <p>Manage your saved payment methods</p>
                </div>

                <button
                  className="add-btn"
                  onClick={() =>
                    alert("Add payment method")
                  }
                >
                  + Add Payment
                </button>

              </div>

              <div className="payment-list">

                {paymentMethods.map((payment) => (
                  <div
                    className="payment-card"
                    key={payment.id}
                  >

                    <div className="payment-icon">
                      {payment.icon}
                    </div>

                    <div>
                      <h3>{payment.type}</h3>
                      <p>{payment.number}</p>
                    </div>

                    <button
                      onClick={() =>
                        alert("Payment method removed")
                      }
                    >
                      🗑️
                    </button>

                  </div>
                ))}

              </div>

            </div>
          )}

          {/* SETTINGS */}
          {activeSection === "settings" && (
            <div className="content-card">

              <div className="content-title">
                <div>
                  <h2>Settings</h2>
                  <p>Manage your app preferences</p>
                </div>
              </div>

              <div className="settings-list">

                <div className="setting-item">
                  <div>
                    <h3>🔔 Notifications</h3>
                    <p>
                      Receive order and promotional
                      notifications
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    defaultChecked
                  />
                </div>

                <div className="setting-item">
                  <div>
                    <h3>📧 Email Updates</h3>
                    <p>
                      Receive updates through email
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    defaultChecked
                  />
                </div>

                <div className="setting-item">
                  <div>
                    <h3>🌙 Dark Mode</h3>
                    <p>
                      Use dark theme for the application
                    </p>
                  </div>

                  <input type="checkbox" />
                </div>

              </div>

            </div>
          )}

        </main>

      </div>

    </div>
  );
};

export default UserProfile;