import React from "react";
import { useNavigate } from "react-router-dom";
import "./BookingSuccess.css";

function BookingSuccess() {
  const navigate = useNavigate();

  return (
    <div className="success-page">
      <div className="success-card">
        <h1>Congratulations!</h1>
        <h2>Your booking is confirmed</h2>
        <p>We will let you know shortly.</p>

        <button
          className="home-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default BookingSuccess;