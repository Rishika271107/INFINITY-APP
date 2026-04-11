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
    alert("Decoration booking confirmed successfully!");
    navigate("/user/home");
  };

  return (
    <div className="confirm-page">
      <div className="confirm-wrapper">
        <button
          className="back-btn"
          onClick={() => navigate("/services/decoration/select", { state: data })}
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
              <span>Price per Day</span>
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
    </div>
  );
}

export default DecorationConfirm;