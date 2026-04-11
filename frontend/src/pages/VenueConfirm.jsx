import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/VenueBooking.css";

function VenueConfirm() {
  const navigate = useNavigate();
  const location = useLocation();

  const bookingData = location.state || {};
  const venue = bookingData.venue || {};
  const details = bookingData.details || {};

  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const [confirmData, setConfirmData] = useState({
    residentialArea: "",
    eventDate: details.date || "",
    time: details.time || "",
    duration: 1,
    guestCount: details.guests || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setConfirmData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (!bookingData.venue || !bookingData.details) {
    return (
      <div className="venue-page">
        <h2>No booking information found.</h2>
        <button
          className="continue-btn"
          onClick={() => navigate("/services/venue")}
        >
          Go Back
        </button>
      </div>
    );
  }

  const pricePerDay = Number(venue.pricePerDay || 0);
  const duration = Number(confirmData.duration || 1);
  const venueAmount = pricePerDay * duration;

  const handleConfirmBooking = () => {
    if (
      !confirmData.residentialArea ||
      !confirmData.eventDate ||
      !confirmData.time ||
      !confirmData.duration ||
      !confirmData.guestCount
    ) {
      alert("Please fill all booking details.");
      return;
    }

    setShowSuccessPopup(true);
  };

  const handleClosePopup = () => {
    setShowSuccessPopup(false);
    navigate("/user/home");
  };

  return (
    <div className="venue-page confirm-page">
      <button className="back-btn confirm-back-btn" onClick={() => navigate(-1)}>
        ← BACK
      </button>

      <div className="stepper confirm-stepper">
        <div className="step active">1</div>
        <div className="line active-line"></div>
        <div className="step active">2</div>
        <div className="line active-line"></div>
        <div className="step active">3</div>
      </div>

      <h1 className="venue-title confirm-title">CONFIRM BOOKING</h1>

      <p className="selected-venue-name confirm-venue-name">
        {venue.name} — {venue.city}
      </p>

      <div className="confirm-layout exact-confirm-layout">
        <div className="confirm-form-card exact-confirm-form-card">
          <div className="form-grid confirm-form-grid">
            <div className="form-group">
              <label>RESIDENTIAL AREA</label>
              <input
                type="text"
                name="residentialArea"
                placeholder="Enter area"
                value={confirmData.residentialArea}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>EVENT DATE</label>
              <input
                type="date"
                name="eventDate"
                value={confirmData.eventDate}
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
              <label>DURATION (DAYS)</label>
              <input
                type="number"
                name="duration"
                min="1"
                value={confirmData.duration}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label>GUEST COUNT</label>
              <input
                type="number"
                name="guestCount"
                placeholder="e.g., 200"
                value={confirmData.guestCount}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="price-summary-card exact-price-summary-card">
          <h2>PRICE SUMMARY</h2>

          <div className="summary-row">
            <span>Price per Day</span>
            <span>₹{pricePerDay.toLocaleString()}</span>
          </div>

          <div className="summary-row">
            <span>Duration</span>
            <span>{duration} day(s)</span>
          </div>

          <hr />

          <div className="summary-total">
            <span>TOTAL</span>
            <span>₹{venueAmount.toLocaleString()}</span>
          </div>

          <button className="confirm-btn" onClick={handleConfirmBooking}>
            CONFIRM BOOKING
          </button>
        </div>
      </div>

{showSuccessPopup && (
  <div className="booking-popup-overlay">
    
    {/* CONFETTI */}
    <div className="confetti-container burst">
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} className="confetti-piece"></div>
      ))}
    </div>

    {/* POPUP CARD */}
    <div className="booking-popup-card">
      <div className="popup-icon">🎉</div>
      <h2>Congratulations for Booking!</h2>
      <p>We will let you know shortly.</p>

      <button className="popup-ok-btn" onClick={handleClosePopup}>
        OK
      </button>
    </div>

  </div>
)}
    </div>
  );
}

export default VenueConfirm;