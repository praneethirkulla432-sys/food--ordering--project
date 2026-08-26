import React, { useState } from "react";
import "./LoginSignup.css";

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      if (!formData.email || !formData.password) {
        alert("Please enter email and password.");
        return;
      }

      alert("🎉 Login successful!");
    } else {
      if (
        !formData.name ||
        !formData.email ||
        !formData.phone ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        alert("Please fill all the fields.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match.");
        return;
      }

      alert("🎉 Account created successfully!");

      setIsLogin(true);
    }
  };

  const handleGoogleLogin = () => {
    alert("Google login selected.");
  };

  return (
    <div className="auth-page">

      {/* LEFT SIDE */}
      <div className="auth-left">

        <div className="auth-brand">
          🍕 Food<span>Express</span>
        </div>

        <div className="auth-left-content">

          <div className="food-emoji">
            🍕🍔🍗
          </div>

          <h1>
            Delicious food,
            <br />
            delivered to you.
          </h1>

          <p>
            Order your favourite meals from the best
            restaurants around you.
          </p>

          <div className="features">

            <div>
              <span>🚀</span>
              <p>Fast Delivery</p>
            </div>

            <div>
              <span>🍽️</span>
              <p>Fresh Food</p>
            </div>

            <div>
              <span>⭐</span>
              <p>Best Restaurants</p>
            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">

        <div className="auth-card">

          {/* Tabs */}
          <div className="auth-tabs">

            <button
              className={isLogin ? "tab active" : "tab"}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>

            <button
              className={!isLogin ? "tab active" : "tab"}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>

          </div>

          {/* Heading */}
          <div className="auth-heading">

            <h2>
              {isLogin
                ? "Welcome Back! 👋"
                : "Create an Account 🎉"}
            </h2>

            <p>
              {isLogin
                ? "Login to continue ordering delicious food."
                : "Sign up to start ordering your favourite food."}
            </p>

          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            {/* Signup Name */}
            {!isLogin && (
              <div className="form-group">

                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                />

              </div>
            )}

            {/* Email */}
            <div className="form-group">

              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />

            </div>

            {/* Phone */}
            {!isLogin && (
              <div className="form-group">

                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />

              </div>
            )}

            {/* Password */}
            <div className="form-group">

              <label>Password</label>

              <div className="password-box">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>

              </div>

            </div>

            {/* Confirm Password */}
            {!isLogin && (
              <div className="form-group">

                <label>Confirm Password</label>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />

              </div>
            )}

            {/* Remember / Forgot */}
            {isLogin && (
              <div className="login-options">

                <label>
                  <input type="checkbox" />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() =>
                    alert("Password reset link requested.")
                  }
                >
                  Forgot Password?
                </button>

              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="auth-submit"
            >
              {isLogin
                ? "Login →"
                : "Create Account →"}
            </button>

          </form>

          {/* Divider */}
          <div className="divider">
            <span>OR</span>
          </div>

          {/* Google */}
          <button
            className="google-btn"
            onClick={handleGoogleLogin}
          >
            <span>G</span>
            Continue with Google
          </button>

          {/* Bottom */}
          <p className="switch-text">

            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? " Sign Up" : " Login"}
            </button>

          </p>

          <p className="terms">
            By continuing, you agree to our
            <span> Terms & Conditions</span> and
            <span> Privacy Policy</span>.
          </p>

        </div>

      </div>

    </div>
  );
};

export default LoginSignup;