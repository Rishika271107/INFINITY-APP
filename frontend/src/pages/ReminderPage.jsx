import React, { useState } from "react";
import { ArrowLeft, Bell, Clock3, Trash2, MapPin, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./ReminderPage.css";

function ReminderPage() {
  const navigate = useNavigate();

  const [reminders, setReminders] = useState([
    {
      id: 1,
      eventName: "WEDDING VENUE VISIT",
      date: "2026-03-10",
      time: "10:00",
      location: "Grand Palace Venue",
      details: "Visit the venue and discuss final setup arrangements.",
    },
    {
      id: 2,
      eventName: "CATERER TASTING",
      date: "2026-03-12",
      time: "14:00",
      location: "Royal Caterers",
      details: "Taste menu options and confirm final dishes.",
    },
    {
      id: 3,
      eventName: "PHOTOGRAPHER MEETING",
      date: "2026-03-15",
      time: "11:00",
      location: "Lens Studio",
      details: "Discuss event photography package and timings.",
    },
    {
      id: 4,
      eventName: "DECORATION FINALIZATION",
      date: "2026-03-18",
      time: "16:00",
      location: "Royal Decor Office",
      details: "Finalize decoration theme, flowers, and stage design.",
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    eventName: "",
    date: "",
    time: "",
    location: "",
    details: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddReminder = (e) => {
    e.preventDefault();

    if (
      !formData.eventName ||
      !formData.date ||
      !formData.time ||
      !formData.location ||
      !formData.details
    ) {
      alert("Please fill all fields.");
      return;
    }

    const newReminder = {
      id: Date.now(),
      ...formData,
      eventName: formData.eventName.toUpperCase(),
    };

    setReminders((prev) => [...prev, newReminder]);

    setFormData({
      eventName: "",
      date: "",
      time: "",
      location: "",
      details: "",
    });

    setShowModal(false);
  };

  const handleDeleteReminder = (id) => {
    const updatedReminders = reminders.filter((item) => item.id !== id);
    setReminders(updatedReminders);
  };

  const formatDateTime = (date, time) => {
    const dateObj = new Date(`${date}T${time}`);
    return dateObj.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className={`reminder-page ${showModal ? "modal-open" : ""}`}>
      <div className="reminder-container">
        <button className="back-btn" onClick={() => navigate("/user/home")}>
          <ArrowLeft size={20} />
          <span>BACK TO DASHBOARD</span>
        </button>

        <div className="reminder-header">
          <div>
            <h1>REMINDERS</h1>
            <p>Upcoming event alerts</p>
          </div>

          <button className="add-btn" onClick={() => setShowModal(true)}>
            + ADD
          </button>
        </div>

        <div className="reminder-list">
          {reminders.map((item, index) => (
            <div
              key={item.id}
              className={`reminder-card ${
                index === reminders.length - 1 ? "active-card" : ""
              }`}
            >
              <div className="reminder-left">
                <Bell size={20} className="bell-icon" />
              </div>

              <div className="reminder-content">
                <h3>{item.eventName}</h3>

                <div className="reminder-meta">
                  <div className="meta-line">
                    <Clock3 size={15} />
                    <span>{formatDateTime(item.date, item.time)}</span>
                  </div>

                  <div className="meta-line">
                    <MapPin size={15} />
                    <span>{item.location}</span>
                  </div>

                  <p className="details-text">{item.details}</p>
                </div>
              </div>

              <button
                className="delete-btn"
                onClick={() => handleDeleteReminder(item.id)}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <h2>Add Reminder</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>

            <form className="reminder-form" onSubmit={handleAddReminder}>
              <div className="form-group">
                <label>Event Name</label>
                <input
                  type="text"
                  name="eventName"
                  value={formData.eventName}
                  onChange={handleInputChange}
                  placeholder="Enter event name"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Enter location"
                />
              </div>

              <div className="form-group">
                <label>Related Details</label>
                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleInputChange}
                  placeholder="Enter additional details"
                  rows="4"
                />
              </div>

              <button type="submit" className="save-btn">
                Save Reminder
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReminderPage;