import React, { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./DecorationList.css";

function DecorationList() {
  const navigate = useNavigate();
  const location = useLocation();
  const formData = location.state || {};

  const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Surat",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Bhopal",
    "Patna",
    "Vadodara",
    "Ghaziabad",
    "Ludhiana",
    "Agra",
    "Nashik",
    "Faridabad",
    "Meerut",
    "Rajkot",
    "Varanasi",
    "Srinagar",
    "Aurangabad",
    "Dhanbad",
    "Amritsar",
    "Prayagraj",
    "Ranchi",
    "Howrah",
    "Coimbatore",
    "Jabalpur",
    "Gwalior",
    "Vijayawada",
    "Jodhpur",
    "Madurai",
    "Raipur",
    "Kota",
    "Guwahati",
    "Chandigarh",
    "Solapur",
    "Hubli",
    "Mysore",
    "Tiruchirappalli",
    "Bareilly",
    "Aligarh",
    "Tiruppur",
    "Moradabad",
    "Jalandhar",
    "Bhubaneswar",
    "Salem",
    "Warangal",
    "Guntur",
    "Noida",
    "Jamshedpur",
    "Cuttack",
    "Kochi",
    "Nellore",
    "Dehradun",
    "Durgapur",
    "Asansol",
    "Rourkela",
    "Kolhapur",
    "Ajmer",
    "Jamnagar",
    "Ujjain",
    "Siliguri",
    "Jhansi",
    "Jammu",
    "Mangalore",
    "Erode",
    "Belgaum",
    "Tirunelveli",
    "Gaya",
    "Udaipur",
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
    "Bollywood",
    "Fairy Tale",
    "Beach",
    "Rustic",
    "Customized",
  ];

  const studioNames = [
    "Royal Orchid Events",
    "Golden Aura Decor",
    "Velvet Touch Creations",
    "Grand Palace Decor",
    "Elite Bloom Studio",
    "Divine Wedding Crafts",
    "Crystal Charm Events",
    "Majestic Moments Decor",
    "Aura Luxe Designers",
    "Imperial Dream Decor",
    "Blissful Knot Decor",
    "Heavenly Vows Studio",
    "Opulent Affair Decor",
    "Signature Celebrations",
    "Radiant Royal Events",
    "Elegant Edge Decor",
    "Luxury Leaf Creations",
    "Starline Event Decor",
    "Infinity Floral Studio",
    "Prestige Party Decor",
    "Moonlight Mandap Studio",
    "Dream Day Decor",
    "Shimmer Bells Events",
    "Regal Petals Decor",
    "Silver Knot Creations",
    "Pearl Wedding Studio",
    "The Decor House",
    "Bloom & Bliss Decor",
    "Golden Petal Events",
    "Celebration Craft Studio",
    "Merry Moments Decor",
    "Urban Charm Events",
    "Lotus Luxe Decor",
    "Classic Crown Studio",
    "Ever After Designs",
    "Magic Touch Decor",
    "Velvet Vows Studio",
    "Sparkle Story Events",
    "Royal Frame Decor",
    "Heritage Event Makers",
  ];

  const normalizeTheme = (theme) => {
    const value = (theme || "").trim().toLowerCase();

    const themeMap = {
      royal: "Royal Theme",
      "royal theme": "Royal Theme",
      pastel: "Pastel Theme",
      "pastel theme": "Pastel Theme",
      luxury: "Luxury Stage",
      "luxury stage": "Luxury Stage",
      led: "LED Decor",
      "led decor": "LED Decor",
      modern: "Modern Minimalist",
      "modern minimalist": "Modern Minimalist",
      garden: "Garden Setup",
      "garden setup": "Garden Setup",
      floral: "Floral",
      balloon: "Balloon",
      traditional: "Traditional",
      vintage: "Vintage",
      bollywood: "Bollywood",
      "fairy tale": "Fairy Tale",
      beach: "Beach",
      rustic: "Rustic",
      customized: "Customized",
      custom: "Customized",
    };

    return themeMap[value] || theme || "";
  };

  const decorators = useMemo(() => {
  return cities.flatMap((city) =>
    styles.flatMap((style) =>
      Array.from({ length: 20 }, (_, index) => {
        let price = 0;

        // price ranges from cheap to luxury
        if (index < 5) {
          // Budget range
          price = 3000 + index * 1000; // 3000 - 7000
        } else if (index < 10) {
          // Standard range
          price = 8000 + (index - 5) * 2000; // 8000 - 16000
        } else if (index < 15) {
          // Premium range
          price = 18000 + (index - 10) * 4000; // 18000 - 34000
        } else {
          // Luxury range
          price = 40000 + (index - 15) * 10000; // 40000 - 80000
        }

        const rating = Number((4.1 + (index % 6) * 0.1).toFixed(1));
        const reviews = 120 + index * 7;

        let badge = "BUDGET";
        if (price >= 40000) badge = "ROYAL";
        else if (price >= 18000) badge = "PREMIUM";
        else if (price >= 8000) badge = "STANDARD";

        const studioName = studioNames[index % studioNames.length];

        return {
          id: `${city}-${style}-${index + 1}`,
          name: `${studioName} ${city}`,
          city,
          style,
          price,
          rating,
          reviews,
          badge,
        };
      })
    )
  );
}, []);
  const filteredDecorators = useMemo(() => {
    const selectedCity = formData.city?.trim().toLowerCase();
    const rawTheme =
      formData.decorationType || formData.theme || formData.style || "";
    const selectedTheme = normalizeTheme(rawTheme).trim().toLowerCase();

    let result = decorators;

    if (selectedCity) {
      result = result.filter(
        (item) => item.city.toLowerCase() === selectedCity
      );
    }

    if (selectedTheme) {
      result = result.filter(
        (item) => item.style.toLowerCase() === selectedTheme
      );
    }

    return result.sort((a, b) => {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return a.price - b.price;
    });
  }, [
    decorators,
    formData.city,
    formData.decorationType,
    formData.theme,
    formData.style,
  ]);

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
          onClick={() => navigate("/services/decoration", { state: formData })}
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

        <h1 className="page-title">SELECT DECORATION PARTNER</h1>

        <p className="selected-city-text">
          {formData.city && (
            <>
              City: <strong>{formData.city}</strong>
            </>
          )}
          {formData.city &&
            (formData.decorationType || formData.theme || formData.style) &&
            " | "}
          {(formData.decorationType || formData.theme || formData.style) && (
            <>
              Theme:{" "}
              <strong>
                {formData.decorationType || formData.theme || formData.style}
              </strong>
            </>
          )}
        </p>

        {filteredDecorators.length === 0 ? (
          <div className="no-results">
            <h2>No decorators found</h2>
            <p>Please go back and choose another city or theme.</p>
          </div>
        ) : (
          <div className="decorator-grid">
            {filteredDecorators.map((decorator) => (
              <div className="decorator-card" key={decorator.id}>
                <div className="decorator-top">
                  <div className="decorator-left">
                    <div className="decorator-badge">{decorator.badge}</div>
                    <h2>{decorator.name}</h2>
                    <p>
                      {decorator.city} • {decorator.style}
                    </p>
                    <span>{decorator.reviews}+ reviews</span>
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
        )}
      </div>
    </div>
  );
}

export default DecorationList;