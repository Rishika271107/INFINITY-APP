import React, { useEffect, useState } from "react";
import {
  Bell,
  CircleUserRound,
  Calculator,
  History,
  CalendarDays,
  User,
  UtensilsCrossed,
  Shirt,
  Camera,
  Flower2,
  MapPin,
  Sparkles,
  LogOut,
  Building2,
  Bot,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";

function UserDashboard() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("services");
  const [userData, setUserData] = useState({
    name: "Guest User",
    email: "guest@example.com",
    phone: "Not available",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser");

    if (!savedUser) {
      navigate("/user/login");
      return;
    }

    const parsedUser = JSON.parse(savedUser);

    setUserData({
      name: parsedUser.name || "Guest User",
      email: parsedUser.email || "guest@example.com",
      phone: parsedUser.phone || "Not available",
    });
  }, [navigate]);

  const services = [
    {
      title: "VENUE",
      description: "Explore premium venue options",
      icon: <Building2 size={28} />,
      details:
        "Browse luxury venues, banquet halls, outdoor spaces, and destination event locations.",
    },
    {
      title: "FOOD SUPPLY",
      description: "Explore premium food supply options",
      icon: <UtensilsCrossed size={28} />,
      details:
        "Choose catering packages, hotel menus, veg and non-veg varieties, and custom food services.",
    },
    {
      title: "DECORATION",
      description: "Explore premium decoration options",
      icon: <Flower2 size={28} />,
      details:
        "Choose floral themes, stage decor, lighting, and luxury ambience styles.",
    },
    {
      title: "FASHION DESIGNING",
      description: "Explore premium fashion designing options",
      icon: <Shirt size={28} />,
      details:
        "Select outfits, styling themes, and designer consultation options.",
    },
    {
      title: "PHOTOGRAPHY",
      description: "Explore premium photography options",
      icon: <Camera size={28} />,
      details:
        "Book photographers, studio packages, and event shoot coverage.",
    },
    {
      title: "TOURIST PLACES",
      description: "Explore premium tourist places options",
      icon: <MapPin size={28} />,
      details:
        "Discover destination event options, travel arrangements, and nearby attractions.",
    },
    {
      title: "MAKEUP",
      description: "Explore premium makeup options",
      icon: <Sparkles size={28} />,
      details:
        "Book makeup artists, bridal makeup, and beauty package services.",
    },
    {
      title: "BUDGET TRACKER",
      description: "Manage your event expenses easily",
      icon: <Calculator size={28} />,
      details:
        "Track event budget, compare expenses, and manage cost planning.",
    },
    {
      title: "AI HELP",
      description: "Get smart event planning assistance instantly",
      icon: <Bot size={28} />,
      details:
        "Use AI help for event ideas, budget suggestions, theme planning, and quick guidance.",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/user/login");
  };

  const handleServiceClick = (serviceTitle) => {
    const serviceRoutes = {
      VENUE: "/services/venue",
      "FOOD SUPPLY": "/services/food",
      DECORATION: "/services/decoration",
      "BUDGET TRACKER": "/user/budget-tracker",
    };

    if (serviceRoutes[serviceTitle]) {
      navigate(serviceRoutes[serviceTitle]);
      return;
    }

    alert(`${serviceTitle} page is not created yet.`);
  };

  const renderServices = () => {
    return (
      <>
        <div className="dashboard-heading-box">
          <h2>EXPLORE SERVICES</h2>
          <p>Choose from our curated luxury event services</p>
        </div>

        <div className="dashboard-services-grid">
          {services.map((service, index) => (
            <div
              className="dashboard-service-card"
              key={index}
              onClick={() => handleServiceClick(service.title)}
            >
              <div className="dashboard-service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </>
    );
  };

  const renderProfile = () => {
    return (
      <div className="dashboard-panel">
        <h2>PROFILE</h2>
        <p>
          <strong>Name:</strong> {userData.name}
        </p>
        <p>
          <strong>Email:</strong> {userData.email}
        </p>
        <p>
          <strong>Phone:</strong> {userData.phone}
        </p>
      </div>
    );
  };

  const renderContent = () => {
    if (activeTab === "services") {
      return renderServices();
    }

    if (activeTab === "profile") {
      return renderProfile();
    }

    return null;
  };

  return (
    <div className="user-dashboard">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <h1>INFINITY</h1>
          <p>Event Management</p>
        </div>

        <nav className="sidebar-menu">
          <button onClick={() => setActiveTab("services")}>
            <Building2 size={20} />
            Services
          </button>

          <button onClick={() => navigate("/user/budget-tracker")}>
            <Calculator size={20} />
            Budget Tracker
          </button>

          <button onClick={() => navigate("/user/past")}>
            <History size={20} />
            Past Activities
          </button>

          <button onClick={() => navigate("/user/reminder")}>
            <Bell size={20} />
            Reminder
          </button>

          <button onClick={() => setActiveTab("profile")}>
            <User size={20} />
            Profile
          </button>

          <button onClick={() => navigate("/user/calendar")}>
            <CalendarDays size={20} />
            Calendar
          </button>

          <button onClick={handleLogout}>
            <LogOut size={20} />
            Logout
          </button>
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <h2>DASHBOARD</h2>

          <div className="dashboard-top-icons">
            <div className="top-icon-wrapper">
              <Bell size={21} />
              <span className="notification-dot"></span>
            </div>

            <div
              className="top-profile-wrapper"
              onClick={() => setActiveTab("profile")}
            >
              <CircleUserRound size={22} />
            </div>
          </div>
        </header>

        <section className="dashboard-content">{renderContent()}</section>
      </main>
    </div>
  );
}

export default UserDashboard;