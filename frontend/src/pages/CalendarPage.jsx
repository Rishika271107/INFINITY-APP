import React, { useState } from "react";
import {
  ArrowLeft,
  Plus,
  CalendarDays,
  X,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./CalendarPage.css";

function CalendarPage() {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(17);

  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Priya's Wedding",
      date: "2026-03-15",
      type: "Wedding",
      location: "",
      description: "",
    },
    {
      id: 2,
      title: "Corporate Gala",
      date: "2026-03-20",
      type: "Corporate",
      location: "",
      description: "",
    },
  ]);

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    type: "",
    location: "",
    description: "",
  });

  const [currentDate, setCurrentDate] = useState(new Date(2026, 2));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const weekDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      title: "",
      date: "",
      type: "",
      location: "",
      description: "",
    });
  };

  const handlePrevMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);

    if (newDate.getFullYear() >= 2020) {
      setCurrentDate(newDate);
      setSelectedDate(1);
    }
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);

    if (newDate.getFullYear() <= 2027) {
      setCurrentDate(newDate);
      setSelectedDate(1);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddEvent = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.date || !formData.type) {
      alert("Please fill Event Title, Date, and Event Type.");
      return;
    }

    const newEvent = {
      id: Date.now(),
      title: formData.title,
      date: formData.date,
      type: formData.type,
      location: formData.location,
      description: formData.description,
    };

    setEvents((prev) => [...prev, newEvent]);
    closeModal();
  };

  const handleDeleteEvent = (id) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  };

  const getEventsForDay = (day) => {
    const formattedDay = String(day).padStart(2, "0");
    const formattedMonth = String(month + 1).padStart(2, "0");
    const fullDate = `${year}-${formattedMonth}-${formattedDay}`;

    return events.filter((event) => event.date === fullDate);
  };

  const upcomingEvents = [...events].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const renderCalendarCells = () => {
    const cells = [];

    for (let i = 0; i < firstDayIndex; i++) {
      cells.push(
        <div key={`empty-${i}`} className="calendar-cell empty"></div>
      );
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDay(day);
      const isSelected = selectedDate === day;
   
      cells.push(
        <div
          key={day}
          className={`calendar-cell ${isSelected ? "selected" : ""}`}
          onClick={() => setSelectedDate(day)}
        >
          <div className="day-number">{day}</div>

          <div className="event-badges">
            {dayEvents.slice(0, 2).map((event) => (
              <div
                key={event.id}
                className={`event-pill ${
                  event.type.toLowerCase().includes("corporate")
                    ? "green-pill"
                    : "gold-pill"
                }`}
              >
                {event.title}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return cells;
  };

  return (
    <div className="calendar-page">
      <div className={`calendar-wrapper ${showModal ? "blurred" : ""}`}>
        <button
          className="back-link"
          onClick={() => navigate("/user/dashboard")}
        >
          <ArrowLeft size={16} />
          <span>BACK TO DASHBOARD</span>
        </button>

        <div className="calendar-header">
          <div>
            <h1>CALENDAR</h1>

            <div className="month-navigation">
              <button
                type="button"
                className="month-nav-btn"
                onClick={handlePrevMonth}
                disabled={year === 2020 && month === 0}
              >
                <ChevronLeft size={16} />
              </button>

              <p>
                {months[month]} {year}
              </p>

              <button
                type="button"
                className="month-nav-btn"
                onClick={handleNextMonth}
                disabled={year === 2027 && month === 11}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <button className="add-event-top-btn" onClick={openModal}>
            <Plus size={16} />
            ADD EVENT
          </button>
        </div>

        <div className="calendar-box">
          <div className="calendar-weekdays">
            {weekDays.map((day) => (
              <div key={day} className="weekday">
                {day}
              </div>
            ))}
          </div>

          <div className="calendar-grid">{renderCalendarCells()}</div>
        </div>

        <div className="upcoming-section">
          <h2>UPCOMING EVENTS</h2>

          <div className="upcoming-list">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="upcoming-card">
                <div className="upcoming-left">
                  <div className="upcoming-icon">
                    <CalendarDays size={16} />
                  </div>

                  <div className="upcoming-content">
                    <h3>{event.title}</h3>
                    <p>{event.date}</p>
                    <span>{event.type}</span>
                    {event.location && <small>{event.location}</small>}
                  </div>
                </div>

                <button
                  className="delete-event-btn"
                  onClick={() => handleDeleteEvent(event.id)}
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="event-modal">
            <div className="modal-header">
              <h2>Add Event</h2>
              <button className="close-btn" onClick={closeModal}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddEvent} className="event-form">
              <div className="form-group">
                <label>Event Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter event title"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Event Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Event Type</label>
                <select
                  name="type"
                  value={formData.type}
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
                  <option value="Workshop">Workshop</option>
                  <option value="Product Launch">Product Launch</option>
                  <option value="Business Expo">Business Expo</option>
                  <option value="Networking Event">Networking Event</option>
                  <option value="Award Ceremony">Award Ceremony</option>
                  <option value="Team Building Event">Team Building Event</option>
                  <option value="Hackathon">Hackathon</option>
                  <option value="College Fest">College Fest</option>
                  <option value="Science Exhibition">Science Exhibition</option>
                  <option value="Tech Conference">Tech Conference</option>
                  <option value="Music Concert">Music Concert</option>
                  <option value="DJ Night">DJ Night</option>
                  <option value="Dance Show">Dance Show</option>
                  <option value="Stand-up Comedy">Stand-up Comedy</option>
                  <option value="Charity Event">Charity Event</option>
                  <option value="Fundraising Event">Fundraising Event</option>
                  <option value="Community Gathering">Community Gathering</option>
                  <option value="Religious Event">Religious Event</option>
                  <option value="Fashion Show">Fashion Show</option>
                  <option value="Art Exhibition">Art Exhibition</option>
                  <option value="Photography Exhibition">
                    Photography Exhibition
                  </option>
                  <option value="Destination Wedding">Destination Wedding</option>
                  <option value="Theme Party">Theme Party</option>
                  <option value="Gala Dinner">Gala Dinner</option>
                  <option value="Food Festival">Food Festival</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter location"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="Enter event description"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" className="submit-event-btn">
                ADD EVENT
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CalendarPage;