import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import "./FoodSelection.css";

function FoodSelection() {
  const navigate = useNavigate();

  const savedDetails =
    JSON.parse(localStorage.getItem("foodSupplyDetails")) || {};
  const city = savedDetails.city || "Delhi";

  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const hotels = [
    {
      id: 1,
      name: "Grand Palace Hotel",
      place: city,
      rating: 4.8,
      tag: "Luxury",
      cuisines: "North Indian, South Indian, Continental",
      description: "Luxury catering with premium veg and non-veg menus",
      price: 1200,
      reviews: "2.4k reviews",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Royal Feast Banquets",
      place: city,
      rating: 4.6,
      tag: "Popular",
      cuisines: "Biryani, Mughlai, Chinese",
      description: "Traditional and modern food services for all events",
      price: 950,
      reviews: "1.8k reviews",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Golden Spoon Caterers",
      place: city,
      rating: 4.7,
      tag: "Luxury",
      cuisines: "Wedding Specials, Desserts, Live Counters",
      description: "Elegant buffet spreads for weddings and receptions",
      price: 1500,
      reviews: "2.1k reviews",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Urban Spice Kitchen",
      place: city,
      rating: 4.4,
      tag: "Trending",
      cuisines: "Italian, Mexican, Fusion",
      description: "Stylish event dining with trending menu combinations",
      price: 800,
      reviews: "1.2k reviews",
      image:
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 5,
      name: "Heritage Flavours",
      place: city,
      rating: 4.5,
      tag: "Popular",
      cuisines: "Chettinad, Tandoori, Sweets",
      description: "Traditional flavour-packed catering for family functions",
      price: 1050,
      reviews: "1.5k reviews",
      image:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 6,
      name: "Elite Event Dine",
      place: city,
      rating: 4.9,
      tag: "Luxury",
      cuisines: "Premium Buffet, Mocktails, Signature Platters",
      description: "Luxury event food curation for grand occasions",
      price: 1800,
      reviews: "3.1k reviews",
      image:
        "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const matchesTab =
        activeTab === "All" ||
        hotel.tag.toLowerCase() === activeTab.toLowerCase();

      const searchText = `${hotel.name} ${hotel.cuisines} ${hotel.description} ${hotel.tag} ${hotel.place}`.toLowerCase();

      const matchesSearch = searchText.includes(searchTerm.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchTerm]);

  const handleViewMenu = (hotel) => {
    localStorage.setItem("selectedHotel", JSON.stringify(hotel));
    navigate(`/services/food/menu/${hotel.id}`);
  };

  return (
    <div className="food-selection-page">
      <button className="food-back-btn" onClick={() => navigate("/user/home")}>
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="food-selection-header">
        <h1>Discover premium restaurants and catering partners in {city}</h1>
        <p>
          Restaurant-style listings inspired by premium food discovery apps
        </p>
      </div>

      <div className="food-search-row">
        <div className="food-search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by restaurant, cuisine, or menu style..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button className="food-filter-btn" type="button">
          <SlidersHorizontal size={18} />
          Filters
        </button>
      </div>

      <div className="food-tabs">
        <button
          className={activeTab === "All" ? "active" : ""}
          onClick={() => setActiveTab("All")}
        >
          All
        </button>

        <button
          className={activeTab === "Luxury" ? "active" : ""}
          onClick={() => setActiveTab("Luxury")}
        >
          Luxury
        </button>

        <button
          className={activeTab === "Popular" ? "active" : ""}
          onClick={() => setActiveTab("Popular")}
        >
          Popular
        </button>

        <button
          className={activeTab === "Trending" ? "active" : ""}
          onClick={() => setActiveTab("Trending")}
        >
          Trending
        </button>
      </div>

      <div className="food-found-text">
        <h2>{filteredHotels.length} places found</h2>
        <p>Restaurant-style listings inspired by premium food discovery apps</p>
      </div>

      <div className="hotel-grid">
        {filteredHotels.length > 0 ? (
          filteredHotels.map((hotel) => (
            <div className="hotel-card" key={hotel.id}>
              <div className="hotel-image-wrap">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="hotel-image"
                />
                <span className="hotel-tag">{hotel.tag}</span>
              </div>

              <div className="hotel-content">
                <div className="hotel-top-row">
                  <div>
                    <h3>{hotel.name}</h3>
                    <p className="hotel-location">
                      <MapPin size={15} />
                      {hotel.place}
                    </p>
                  </div>

                  <div className="hotel-rating">
                    <Star size={14} fill="currentColor" />
                    {hotel.rating}
                  </div>
                </div>

                <p className="hotel-cuisines">{hotel.cuisines}</p>
                <p className="hotel-description">{hotel.description}</p>

                <div className="hotel-bottom-info">
                  <span>₹{hotel.price.toLocaleString()} for one</span>
                  <span>{hotel.reviews}</span>
                </div>

                <div className="hotel-actions">
                  <button
                    className="view-menu-btn"
                    onClick={() => handleViewMenu(hotel)}
                  >
                    View Menu
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results-card">
            <h3>No restaurants found</h3>
            <p>Try changing the search text or selecting another tab.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FoodSelection;