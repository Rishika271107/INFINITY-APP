import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import venueData from "../data/venueData";
import "../styles/VenueBooking.css";

function VenueSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const details = location.state;

  if (!details) {
    return (
      <div className="venue-page">
        <h2>No venue details found.</h2>
        <button
          className="continue-btn"
          onClick={() => navigate("/services/venue")}
        >
          Go Back
        </button>
      </div>
    );
  }

  const guests = Number(details.guests || 0);

  const filteredVenues = venueData
    .filter((venue) => {
      const cityMatch =
        venue.city.toLowerCase() === details.city.toLowerCase();

      const guestMatch = venue.capacity >= guests;

      return cityMatch && guestMatch;
    })
    .sort((a, b) => {
      const diffA = a.capacity - guests;
      const diffB = b.capacity - guests;
      return diffA - diffB;
    });

  const handleBookNow = (venue) => {
    navigate("/services/venue/confirm", {
      state: {
        details,
        venue,
      },
    });
  };

  const handleCustomise = (venue) => {
    navigate("/services/venue/confirm", {
      state: {
        details,
        venue,
        isCustomise: true,
      },
    });
  };

  return (
    <div className="venue-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← BACK
      </button>

      <div className="stepper">
        <div className="step active">1</div>
        <div className="line active-line"></div>
        <div className="step active">2</div>
        <div className="line"></div>
        <div className="step">3</div>
      </div>

      <h1 className="venue-title">SELECT A VENUE</h1>

      {filteredVenues.length === 0 ? (
        <div className="no-results">
          <p>No venues matched your guest count in this city.</p>
          <p>Try entering a smaller number of guests.</p>
        </div>
      ) : (
        <div className="venue-list">
          {filteredVenues.map((venue) => (
            <div className="venue-item-card compact-card" key={venue.id}>
              <div className="venue-icon">🏨</div>

              <div className="venue-info">
                <h2>{venue.name}</h2>
                <p>{venue.city}</p>
                <p>
                  ⭐ {venue.rating} ({venue.reviews} reviews)
                </p>
                <h3>₹{venue.pricePerDay.toLocaleString()}/day</h3>
                <p>Capacity: {venue.capacity} guests</p>
              </div>

              <div className="venue-action-buttons">
                <button
                  className="book-now-btn small-btn"
                  onClick={() => handleBookNow(venue)}
                >
                  BOOK NOW
                </button>

                <button
                  className="customise-btn small-btn"
                  onClick={() => handleCustomise(venue)}
                >
                  CUSTOMISE
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default VenueSelection;