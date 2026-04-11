import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/VenueBooking.css";

function VenueDetails() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    eventType: "",
    city: "",
    date: "",
    time: "",
    guests: "",
    decoration: "Yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContinue = () => {
    if (
      !formData.eventType ||
      !formData.city ||
      !formData.date ||
      !formData.time ||
      !formData.guests
    ) {
      alert("Please fill all the details.");
      return;
    }

    navigate("/services/venue/select", { state: formData });
  };

  return (
    <div className="venue-page">
      <button className="back-btn" onClick={() => navigate("/user/home")}>
        ← BACK TO DASHBOARD
      </button>

      <div className="stepper">
        <div className="step active">1</div>
        <div className="line"></div>
        <div className="step">2</div>
        <div className="line"></div>
        <div className="step">3</div>
      </div>

      <h1 className="venue-title">VENUE DETAILS</h1>

      <div className="venue-form-card">
        <div className="form-grid">
          <div className="form-group">
            <label>EVENT TYPE</label>
            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
            >
              <option value="">Select type</option>
              <option value="Special Occasions">Special Occasions</option>
              <option value="Engagement">Engagement</option>
              <option value="Birthday">Birthday</option>
              <option value="Reception">Reception</option>
              <option value="Haldi">Haldi</option>
              <option value="Festival">Festival</option>
              <option value="Marriage">Marriage</option>
              <option value="Party">Party</option>
              <option value="Anniversary">Anniversary</option>
              <option value="Seminar">Seminar</option>
              <option value="Farewell">Farewell</option>
              <option value="Baby Shower">Baby Shower</option>
              <option value="Naming Ceremony">Naming Ceremony</option>
              <option value="Housewarming">Housewarming</option>
              <option value="Graduation Party">Graduation Party</option>
              <option value="Retirement Party">Retirement Party</option>
              <option value="Corporate Meeting">Corporate Meeting</option>
              <option value="Conference">Conference</option>
              <option value="Product Launch">Product Launch</option>
              <option value="Business Expo">Business Expo</option>
              <option value="Networking Event">Networking Event</option>
              <option value="Award Ceremony">Award Ceremony</option>
              <option value="Music Concert">Music Concert</option>
              <option value="DJ Night">DJ Night</option>
              <option value="Dance Show">Dance Show</option>
              <option value="Stand-up Comedy">Stand-up Comedy</option>
              <option value="Religious Event">Religious Event</option>
              <option value="Fashion Show">Fashion Show</option>
              <option value="Art Exhibition">Art Exhibition</option>
              <option value="Photography Exhibition">Photography Exhibition</option>
              <option value="Destination Wedding">Destination Wedding</option>
              <option value="Theme Party">Theme Party</option>
              <option value="Gala Dinner">Gala Dinner</option>
              <option value="Food Festival">Food Festival</option>
              <option value="Custom Event">Custom Event</option>
            </select>
          </div>

          <div className="form-group">
            <label>CITY</label>
            <select
              name="city"
              value={formData.city}
              onChange={handleChange}
            >
              <option value="">Select city</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Chennai">Chennai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Udaipur">Udaipur</option>
              <option value="Delhi">Delhi</option>
              <option value="Jaipur">Jaipur</option>
              <option value="Madurai">Madurai</option>
              <option value="Coimbatore">Coimbatore</option>
              <option value="Trichy">Trichy</option>
              <option value="Salem">Salem</option>
              <option value="Tirunelveli">Tirunelveli</option>
              <option value="Mysore">Mysore</option>
              <option value="Mangalore">Mangalore</option>
              <option value="Hubli">Hubli</option>
              <option value="Kochi">Kochi</option>
              <option value="Trivandrum">Trivandrum</option>
              <option value="Lucknow">Lucknow</option>
              <option value="Kanpur">Kanpur</option>
              <option value="Varanasi">Varanasi</option>
              <option value="Agra">Agra</option>
              <option value="Prayagraj">Prayagraj</option>
              <option value="Jodhpur">Jodhpur</option>
              <option value="Bhopal">Bhopal</option>
              <option value="Indore">Indore</option>
              <option value="Chandigarh">Chandigarh</option>
              <option value="Amritsar">Amritsar</option>
              <option value="Ludhiana">Ludhiana</option>
              <option value="Dehradun">Dehradun</option>
              <option value="Haridwar">Haridwar</option>
              <option value="Shimla">Shimla</option>
              <option value="Manali">Manali</option>
              <option value="Srinagar">Srinagar</option>
              <option value="Jammu">Jammu</option>
              <option value="Patna">Patna</option>
            </select>
          </div>

          <div className="form-group">
            <label>DATE</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>TIME</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>NUMBER OF GUESTS</label>
            <input
              type="number"
              name="guests"
              placeholder="Enter guest count"
              value={formData.guests}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="decoration-section">
          <label>DECORATION REQUIRED?</label>
          <div className="toggle-buttons">
            <button
              type="button"
              className={
                formData.decoration === "Yes" ? "toggle active" : "toggle"
              }
              onClick={() =>
                setFormData((prev) => ({ ...prev, decoration: "Yes" }))
              }
            >
              Yes
            </button>

            <button
              type="button"
              className={
                formData.decoration === "No" ? "toggle active" : "toggle"
              }
              onClick={() =>
                setFormData((prev) => ({ ...prev, decoration: "No" }))
              }
            >
              No
            </button>
          </div>
        </div>

        <button className="continue-btn" onClick={handleContinue}>
          CONTINUE
        </button>
      </div>
    </div>
  );
}

export default VenueDetails;