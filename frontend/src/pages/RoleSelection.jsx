import React from "react";
import { User, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./RoleSelection.css";

function RoleSelection() {
  const navigate = useNavigate();

  const handleUserClick = () => {
    navigate("/user/login");
  };

  const handleAdminClick = () => {
    alert("Admin page will be built next");
  };

  const handleBackHome = () => {
    navigate("/");
  };

  return (
    <section className="role-page">
      <div className="role-overlay"></div>

      <div className="role-container">
        <p className="role-subtitle">CHOOSE YOUR ROLE</p>
        <h1 className="role-title">WELCOME BACK</h1>
        <div className="role-line"></div>

        <div className="role-cards">
          <div className="role-card" onClick={handleUserClick}>
            <div className="role-icon-box">
              <User size={34} />
            </div>
            <h2>User</h2>
            <p>Plan and book your dream events with ease</p>
          </div>

          <div className="role-card" onClick={handleAdminClick}>
            <div className="role-icon-box">
              <ShieldCheck size={34} />
            </div>
            <h2>Admin</h2>
            <p>Manage your services and grow your business</p>
          </div>
        </div>

        <button className="back-home-btn" onClick={handleBackHome}>
          ← BACK TO HOME
        </button>
      </div>
    </section>
  );
}

export default RoleSelection;