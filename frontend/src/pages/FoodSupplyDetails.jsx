import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, MapPin } from "lucide-react";
import "./FoodSupplyDetails.css";

function FoodSupplyDetails() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    city: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleContinue = () => {
    if (!formData.date || !formData.time || !formData.city) {
      alert("Please fill all details");
      return;
    }

    localStorage.setItem("foodSupplyDetails", JSON.stringify(formData));
    navigate("/services/food/select");
  };

  return (
    <div className="food-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back
      </button>

      <div className="food-details-card">
        <h1>Food Supply Details</h1>
        <p>Enter date, time and city to find hotels</p>

        <div className="input-group">
          <label>
            <CalendarDays size={18} /> Date
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>
            <Clock3 size={18} /> Time
          </label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>
            <MapPin size={18} /> City
          </label>
          <input
            type="text"
            name="city"
            placeholder="Enter city"
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        <button className="continue-btn" onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
}

export default FoodSupplyDetails;