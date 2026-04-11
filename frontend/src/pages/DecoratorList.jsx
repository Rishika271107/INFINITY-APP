import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./DecoratorList.css";

function DecoratorList() {
  const navigate = useNavigate();
  const location = useLocation();

  const formData = location.state || {};

  const cities = [
    "Hyderabad",
    "Chennai",
    "Bangalore",
    "Mumbai",
    "Delhi",
    "Jaipur",
    "Pune",
    "Kochi",
    "Coimbatore",
    "Madurai",
  ];

  const styles = [
    "Floral",
    "Balloon",
    "Traditional",
    "Royal Theme",
    "Modern Minimalist",
    "LED Decor",
    "Garden Setup",
    "Pastel Theme",
    "Luxury Stage",
    "Vintage",
  ];

  const decorators = Array.from({ length: 120 }, (_, index) => {
    const city = cities[index % cities.length];
    const style = styles[index % styles.length];
    const price = 8000 + index * 250;
    const rating = (4.5 + (index % 5) * 0.1).toFixed(1);
    const reviews = 120 + index * 3;

    return {
      id: index + 1,
      name: `${city} Decor Studio ${index + 1}`,
      city,
      style,
      price,
      rating,
      reviews,
    };
  });

  const filteredDecorators = formData.city
    ? decorators.filter((item) => item.city === formData.city)
    : decorators;

  const handleBookNow = (decorator) => {
    navigate("/services/decoration/confirm", {
      state: {
        ...formData,
        decorator,
      },
    });
  };

  const handleCustomize = (decorator) => {
    navigate("/services/decoration/customize", {
      state: {
        ...formData,
        decorator,
      },
    });
  };

  return (
    <div className="decorator-page">
      <div className="decorator-wrapper">
        <button
          className="back-btn"
          onClick={() => navigate("/services/decoration")}
        >
          ← BACK
        </button>

        <div className="stepper">
          <div className="step active">1</div>
          <div className="line active-line"></div>
          <div className="step active">2</div>
          <div className="line"></div>
          <div className="step">3</div>
        </div>

        <h1 className="page-title">SELECT A DECORATOR</h1>

        <div className="decorator-grid">
          {filteredDecorators.map((decorator) => (
            <div className="decorator-card" key={decorator.id}>
              <div className="decorator-top">
                <div>
                  <h2>{decorator.name}</h2>
                  <p>
                    {decorator.city} · {decorator.style}
                  </p>
                  <span>{decorator.reviews} reviews</span>
                </div>
                <div className="rating">⭐ {decorator.rating}</div>
              </div>

              <div className="decorator-bottom">
                <h3>₹{decorator.price.toLocaleString()}/day</h3>

                <div className="action-buttons">
                  <button
                    className="book-btn"
                    onClick={() => handleBookNow(decorator)}
                  >
                    BOOK NOW
                  </button>

                  <button
                    className="customize-btn"
                    onClick={() => handleCustomize(decorator)}
                  >
                    CUSTOMIZE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DecoratorList;