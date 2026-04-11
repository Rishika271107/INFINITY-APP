import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function UserLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const { name, email, password } = formData;

    if (!name || !email || !password) {
      setMessage("Please fill in all fields.");
      return;
    }

    const userData = {
      name,
      email,
      role: "User",
      loginType: "login",
    };

    localStorage.setItem("loggedInUser", JSON.stringify(userData));
    setMessage("Login successful!");

    setTimeout(() => {
      navigate("/user/home");
    }, 800);
  };

  return (
    <section className="auth-page">
      <div className="auth-overlay"></div>

      <div className="auth-wrapper">
        <p className="auth-subtitle">USER LOGIN</p>
        <h1 className="auth-title">WELCOME BACK</h1>
        <div className="auth-line"></div>

        <form className="auth-card" onSubmit={handleLogin}>
          <div className="auth-field">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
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

          {message && <p className="auth-message">{message}</p>}

          <button type="submit" className="auth-submit-btn">
            CONFIRM DETAILS
          </button>

          <p className="auth-switch-text">
            Don't have an account?{" "}
            <span onClick={() => navigate("/user/signup")}>Sign Up</span>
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

export default UserLogin;