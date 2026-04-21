import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./DecorationConfirm.css";

function DecorationConfirm() {
  const navigate = useNavigate();
  const location = useLocation();

  const data = location.state || {};
  const decorator = data.decorator || {};

  const [confirmData, setConfirmData] = useState({
    date: data.date || "",
    time: data.time || "",
    venue: "",
    duration: 1,
  });

  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setConfirmData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const pricePerDay = decorator.price || 10000;
  const total = pricePerDay * Number(confirmData.duration || 1);

  const handleConfirmBooking = () => {
    setShowSuccessPopup(true);
  };

  const handlePopupClose = () => {
    setShowSuccessPopup(false);
    navigate("/user/home");
  };

  return (
    <div className="confirm-page">
      <div className="confirm-wrapper">
        <button
          className="back-btn"
          onClick={() =>
            navigate("/services/decoration/select", { state: data })
          }
        >
          ← BACK
        </button>

        <div className="stepper">
          <div className="step active">1</div>
          <div className="line active-line"></div>
          <div className="step active">2</div>
          <div className="line active-line"></div>
          <div className="step active">3</div>
        </div>

        <h1 className="page-title">CONFIRM BOOKING</h1>

        <p className="decorator-name">
          {decorator.name || "Celebration Co."} — {decorator.city || "Hyderabad"}
        </p>

        <div className="confirm-layout">
          <div className="confirm-form-card">
            <div className="confirm-grid">
              <div className="form-group">
                <label>DATE</label>
                <input
                  type="date"
                  name="date"
                  value={confirmData.date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>TIME</label>
                <input
                  type="time"
                  name="time"
                  value={confirmData.time}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>VENUE</label>
                <input
                  type="text"
                  name="venue"
                  placeholder="Enter venue"
                  value={confirmData.venue}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>DURATION (DAYS)</label>
                <input
                  type="number"
                  name="duration"
                  min="1"
                  value={confirmData.duration}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="summary-card">
            <h2>PRICE SUMMARY</h2>

            <div className="summary-row">
              <span>Decoration Charge</span>
              <span>₹{pricePerDay.toLocaleString()}</span>
            </div>

            <div className="summary-row">
              <span>Duration</span>
              <span>{confirmData.duration} day(s)</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>TOTAL</span>
              <span>₹{total.toLocaleString()}</span>
            </div>

            <button className="gold-btn full-btn" onClick={handleConfirmBooking}>
              CONFIRM BOOKING
            </button>
          </div>
        </div>
      </div>

      {showSuccessPopup && (
  <div className="success-popup-overlay">

    {/* CONFETTI HERE */}
    <div className="confetti-container">
      {Array.from({ length: 60 }).map((_, i) => (
        <span
          key={i}
          className="confetti"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${3 + Math.random() * 3}s`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        ></span>
      ))}
    </div>

    {/* YOUR POPUP */}
    <div className="success-popup">
      <div className="success-icon">✓</div>
      <h2>Congratulations!</h2>
      <p>Your decoration booking has been confirmed successfully.</p>
      <p>We will let you know shortly.</p>

      <button className="success-popup-btn" onClick={handlePopupClose}>
        OK
      </button>
    </div>

  </div>
)}
    </div>
  );
}

export default DecorationConfirm;