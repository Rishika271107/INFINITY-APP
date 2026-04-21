import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DecorationDetails.css";

function DecorationDetails() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    decorationType: "",
    city: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContinue = () => {
    const { decorationType, city, date, time } = formData;

    if (!decorationType || !city || !date || !time) {
      alert("Please fill all fields before continuing.");
      return;
    }

    navigate("/services/decoration/decorators", {
      state: formData,
    });
  };

  return (
    <div className="decoration-page">
      <div className="decoration-wrapper">
        <button className="back-btn" onClick={() => navigate("/user/home")}>
          ← BACK TO DASHBOARD
        </button>

        <div className="stepper">
          <div className="step active">1</div>
          <div className="line"></div>
          <div className="step">2</div>
          <div className="line"></div>
          <div className="step">3</div>
          <div className="line"></div>
          <div className="step">4</div>
        </div>

        <h1 className="page-title">DECORATION DETAILS</h1>

        <div className="details-card">
          <div className="form-grid">
            <div className="form-group">
              <label>DECORATION TYPE</label>
              <select
                name="decorationType"
                value={formData.decorationType}
                onChange={handleChange}
              >
                <option value="">Select decoration type</option>
                <option value="Floral">Floral</option>
                <option value="Balloon">Balloon</option>
                <option value="Traditional">Traditional</option>
                <option value="Royal">Royal</option>
                <option value="Modern">Modern</option>
                <option value="Minimalist">Minimalist</option>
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
                <option value="Hyderabad">Hyderabad</option>
                <option value="Chennai">Chennai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Jaipur">Jaipur</option>
                <option value="Pune">Pune</option>
                <option value="Kochi">Kochi</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Madurai">Madurai</option>
              </select>
            </div>

            <div className="row">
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
                  onChange={(e) => {
                    handleChange(e);
                    e.target.blur();
                  }}
                />
              </div>
            </div>
          </div>

          <button className="gold-btn" onClick={handleContinue}>
            CONTINUE
          </button>
        </div>
      </div>
    </div>
  );
}

export default DecorationDetails;