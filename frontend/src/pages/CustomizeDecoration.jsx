import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CustomizeDecoration.css";

function CustomizeDecoration() {
  const navigate = useNavigate();
  const location = useLocation();

  const passedData = location.state || {};

  const [customData, setCustomData] = useState({
    preferredTheme: "",
    description: "",
    referenceImage: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setCustomData((prev) => ({
      ...prev,
      referenceImage: e.target.files[0],
    }));
  };

  const handleBookNow = () => {
    navigate("/services/decoration/confirm", {
      state: {
        ...passedData,
        customData,
      },
    });
  };

  return (
    <div className="custom-page">
      <div className="custom-wrapper">
        <button
          className="back-btn"
          onClick={() =>
            navigate("/services/decoration/select", { state: passedData })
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

        <h1 className="page-title">CUSTOMIZE DECORATION</h1>

        <div className="custom-card">
          <div className="form-group">
            <label>UPLOAD REFERENCE PICTURES</label>
            <input type="file" accept="image/*" onChange={handleFileChange} />
          </div>

          <div className="form-group">
            <label>DECORATION THEME (OPTIONAL)</label>
            <select
              name="preferredTheme"
              value={customData.preferredTheme}
              onChange={handleChange}
            >
              <option value="">Select optional theme</option>
              <option value="Floral">Floral</option>
              <option value="Balloon">Balloon</option>
              <option value="Traditional">Traditional</option>
              <option value="Royal">Royal</option>
              <option value="Modern">Modern</option>
              <option value="Minimal">Minimal</option>
              <option value="Pastel">Pastel</option>
              <option value="Classic Wedding">Classic Wedding</option>
            </select>
          </div>

          <div className="form-group">
            <label>DESCRIPTION</label>
            <textarea
              name="description"
              rows="6"
              placeholder="Describe the decoration style, colors, flowers, stage setup, balloon design, entrance decor, lighting, or anything else you want..."
              value={customData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <button className="gold-btn" onClick={handleBookNow}>
          NEXT →
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomizeDecoration;