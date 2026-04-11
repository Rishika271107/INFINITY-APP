import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function UserSignup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSignup = (e) => {
    e.preventDefault();

    const { username, email, phone, password, confirmPassword } = formData;

    if (!username || !email || !phone || !password || !confirmPassword) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    const userData = {
      name: username,
      email,
      phone,
      role: "User",
      loginType: "signup",
    };

    localStorage.setItem("loggedInUser", JSON.stringify(userData));
    setMessage("Signup successful!");

    setTimeout(() => {
      navigate("/user/home");
    }, 800);
  };

  return (
    <section className="auth-page">
      <div className="auth-overlay"></div>

      <div className="auth-wrapper">
        <p className="auth-subtitle">USER SIGN UP</p>
        <h1 className="auth-title">CREATE ACCOUNT</h1>
        <div className="auth-line"></div>

        <form className="auth-card" onSubmit={handleSignup}>
          <div className="auth-field">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div className="auth-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="auth-field">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              placeholder="9876543210"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="auth-field">
            <label>Confirm Password</label>
            <div className="password-box">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {message && <p className="auth-message">{message}</p>}

          <button type="submit" className="auth-submit-btn">
            CONFIRM DETAILS
          </button>

          <p className="auth-switch-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/user/login")}>Login</span>
          </p>
        </form>

        <button
          className="auth-back-btn"
          onClick={() => navigate("/role-selection")}
        >
          ← BACK TO ROLE SELECTION
        </button>
      </div>
    </section>
  );
}

export default UserSignup;