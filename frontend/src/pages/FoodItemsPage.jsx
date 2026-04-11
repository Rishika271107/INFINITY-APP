import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import "./FoodItemsPage.css";

function FoodItemsPage() {
  const navigate = useNavigate();
  const selectedHotel = JSON.parse(localStorage.getItem("selectedHotel")) || {
    name: "Selected Hotel",
  };

  const [filter, setFilter] = useState("all");
  const [cart, setCart] = useState({});

  const foodItems = [
    { id: 1, name: "Paneer Butter Masala", type: "veg", price: 220, category: "Main Course" },
    { id: 2, name: "Veg Biryani", type: "veg", price: 180, category: "Rice" },
    { id: 3, name: "Gobi Manchurian", type: "veg", price: 160, category: "Starter" },
    { id: 4, name: "Butter Naan", type: "veg", price: 40, category: "Bread" },
    { id: 5, name: "Dal Tadka", type: "veg", price: 140, category: "Main Course" },
    { id: 6, name: "Mushroom Fried Rice", type: "veg", price: 170, category: "Rice" },
    { id: 7, name: "Veg Noodles", type: "veg", price: 150, category: "Chinese" },
    { id: 8, name: "Malai Kofta", type: "veg", price: 210, category: "Main Course" },
    { id: 9, name: "Chicken Biryani", type: "nonveg", price: 260, category: "Rice" },
    { id: 10, name: "Chicken 65", type: "nonveg", price: 240, category: "Starter" },
    { id: 11, name: "Mutton Curry", type: "nonveg", price: 320, category: "Main Course" },
    { id: 12, name: "Fish Fry", type: "nonveg", price: 280, category: "Starter" },
    { id: 13, name: "Prawn Masala", type: "nonveg", price: 300, category: "Main Course" },
    { id: 14, name: "Egg Fried Rice", type: "nonveg", price: 190, category: "Rice" },
    { id: 15, name: "Chicken Noodles", type: "nonveg", price: 200, category: "Chinese" },
    { id: 16, name: "Grilled Chicken", type: "nonveg", price: 350, category: "Starter" },
  ];

  const filteredItems = useMemo(() => {
    if (filter === "all") return foodItems;
    return foodItems.filter((item) => item.type === filter);
  }, [filter]);

  const addToCart = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        ...item,
        quantity: prev[item.id] ? prev[item.id].quantity + 1 : 1,
      },
    }));
  };

  const increaseQty = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        ...prev[item.id],
        quantity: prev[item.id].quantity + 1,
      },
    }));
  };

  const decreaseQty = (item) => {
    setCart((prev) => {
      const existing = prev[item.id];
      if (!existing) return prev;

      if (existing.quantity === 1) {
        const updated = { ...prev };
        delete updated[item.id];
        return updated;
      }

      return {
        ...prev,
        [item.id]: {
          ...existing,
          quantity: existing.quantity - 1,
        },
      };
    });
  };

  const cartItems = Object.values(cart);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleConfirm = () => {
    if (cartItems.length === 0) {
      alert("Please add at least one food item");
      return;
    }

    alert(`Order confirmed from ${selectedHotel.name}\nTotal Amount: ₹${totalAmount}`);
  };

  return (
    <div className="food-items-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back
      </button>

      <div className="food-header">
        <div>
          <h1>{selectedHotel.name}</h1>
          <p>Select your food items</p>
        </div>

        <div className="filter-box">
          <label>Filter</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="veg">Veg</option>
            <option value="nonveg">Non-Veg</option>
          </select>
        </div>
      </div>

      <div className="food-layout">
        <div className="food-list">
          {filteredItems.map((item) => (
            <div className="food-card-item" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.category}</p>
                <span className={`tag ${item.type}`}>
                  {item.type === "veg" ? "Veg" : "Non-Veg"}
                </span>
                <h4>₹{item.price}</h4>
              </div>

              <div className="action-area">
                {!cart[item.id] ? (
                  <button className="add-btn" onClick={() => addToCart(item)}>
                    Add
                  </button>
                ) : (
                  <div className="qty-box">
                    <button onClick={() => decreaseQty(item)}>-</button>
                    <span>{cart[item.id].quantity}</span>
                    <button onClick={() => increaseQty(item)}>+</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="cart-panel">
          <div className="cart-title">
            <ShoppingCart size={20} />
            <h2>Cart</h2>
          </div>

          {cartItems.length === 0 ? (
            <p className="empty-cart">No items added yet</p>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div className="cart-row" key={item.id}>
                    <div>
                      <h4>{item.name}</h4>
                      <p>
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}
              </div>

              <div className="cart-total">
                <h3>Total</h3>
                <h3>₹{totalAmount}</h3>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="confirm-wrapper">
        <button className="confirm-btn" onClick={handleConfirm}>
          Confirm
        </button>
      </div>
    </div>
  );
}

export default FoodItemsPage;