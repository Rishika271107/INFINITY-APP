import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Plus, Minus, MapPin } from "lucide-react";
import { allMenuItems } from "../data/foodMenuData";
import "./FoodMenu.css";

function FoodMenu() {
  const navigate = useNavigate();
  const selectedHotel =
    JSON.parse(localStorage.getItem("selectedHotel")) || {};

  const [foodType, setFoodType] = useState("veg");
  const [cart, setCart] = useState({});
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = useMemo(() => {
    return allMenuItems.filter((item) => {
      const matchesType = item.type === foodType;
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      return matchesType && matchesSearch;
    });
  }, [foodType, searchTerm]);

  const handleAdd = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        ...item,
        quantity: prev[item.id] ? prev[item.id].quantity + 1 : 1,
      },
    }));
  };

  const handleIncrease = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        ...prev[item.id],
        quantity: prev[item.id].quantity + 1,
      },
    }));
  };

  const handleDecrease = (item) => {
    setCart((prev) => {
      const updated = { ...prev };

      if (updated[item.id].quantity === 1) {
        delete updated[item.id];
      } else {
        updated[item.id] = {
          ...updated[item.id],
          quantity: updated[item.id].quantity - 1,
        };
      }

      return updated;
    });
  };

  const cartItems = Object.values(cart);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="food-menu-page">
      <button
        className="menu-back-btn"
        onClick={() => navigate("/services/food/select")}
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="menu-top-section">
        <div className="menu-header-left">
          <h1>{selectedHotel.name || "Restaurant Menu"}</h1>

          <p className="menu-location">
            <MapPin size={16} />
            {selectedHotel.place || "Delhi"}
          </p>

          <p className="menu-subtitle">
            Choose items for your event. Add quantity and see total amount
            instantly.
          </p>
        </div>

        <div className="food-type-toggle">
          <span className={foodType === "veg" ? "active-label" : ""}>Veg</span>

          <label className="switch">
            <input
              type="checkbox"
              checked={foodType === "nonveg"}
              onChange={(e) =>
                setFoodType(e.target.checked ? "nonveg" : "veg")
              }
            />
            <span className="slider"></span>
          </label>

          <span className={foodType === "nonveg" ? "active-label" : ""}>
            Non-Veg
          </span>
        </div>
      </div>

      <div className="menu-search-wrap">
        <input
          type="text"
          placeholder={`Search ${
            foodType === "veg" ? "veg" : "non-veg"
          } items...`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="menu-search-input"
        />
      </div>

      <div className="menu-layout">
        <div className="menu-items-section">
          <h2>
            {foodType === "veg" ? "Veg Menu Items" : "Non-Veg Menu Items"} (
            {filteredItems.length})
          </h2>

          <div className="menu-grid">
            {filteredItems.map((item) => (
              <div className="menu-card" key={item.id}>
                <div className="menu-card-body">
                  <div className="menu-card-top">
                    <div>
                      <span
                        className={`food-badge ${
                          item.type === "veg" ? "veg-badge" : "nonveg-badge"
                        }`}
                      >
                        {item.type === "veg" ? "Veg" : "Non-Veg"}
                      </span>

                      <h3>{item.name}</h3>
                      
                    </div>

                    <div className="menu-price">₹{item.price}</div>
                  </div>

                  {!cart[item.id] ? (
                    <button className="add-btn" onClick={() => handleAdd(item)}>
                      Add
                    </button>
                  ) : (
                    <div className="quantity-box">
                      <button onClick={() => handleDecrease(item)}>
                        <Minus size={16} />
                      </button>
                      <span>{cart[item.id].quantity}</span>
                      <button onClick={() => handleIncrease(item)}>
                        <Plus size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <div className="cart-card">
            <div className="cart-title">
              <ShoppingCart size={20} />
              <h3>Your Cart</h3>
            </div>

            {cartItems.length === 0 ? (
              <p className="empty-cart">No food items added yet.</p>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div>
                        <h4>{item.name}</h4>
                        <p>
                          ₹{item.price} × {item.quantity}
                        </p>
                      </div>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Total Quantity</span>
                    <span>{totalItems}</span>
                  </div>

                  <div className="summary-row total-row">
                    <span>Total Amount</span>
                    <span>₹{totalAmount}</span>
                  </div>
                </div>

                <button className="checkout-btn">Proceed</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodMenu;