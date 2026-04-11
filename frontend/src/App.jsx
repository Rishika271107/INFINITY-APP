import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Main Pages
import Home from "./pages/Home";
import RoleSelection from "./pages/RoleSelection";
import UserLogin from "./pages/UserLogin";
import UserSignup from "./pages/UserSignup";
import UserDashboard from "./pages/UserDashboard";
import BudgetTracker from "./pages/BudgetTracker";
import PastActivities from "./pages/PastActivities";
import ReminderPage from "./pages/ReminderPage";
import CalendarPage from "./pages/CalendarPage";

// Venue Pages
import VenueDetails from "./pages/VenueDetails";
import VenueSelection from "./pages/VenueSelection";
import VenueConfirm from "./pages/VenueConfirm";

// Food Pages
import FoodSupplyDetails from "./pages/FoodSupplyDetails";
import FoodSelection from "./pages/FoodSelection";
import FoodMenu from "./pages/FoodMenu";

import DecorationDetails from "./pages/DecorationDetails";
import DecoratorList from "./pages/DecoratorList";
import CustomizeDecoration from "./pages/CustomizeDecoration";
import DecorationConfirm from "./pages/DecorationConfirm";


function App() {
  return (
    <Router>
      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/role-selection" element={<RoleSelection />} />

        {/* User Auth */}
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/signup" element={<UserSignup />} />

        {/* Dashboard */}
        <Route path="/user/home" element={<UserDashboard />} />

        {/* User Pages */}
        <Route path="/user/budget-tracker" element={<BudgetTracker />} />
        <Route path="/user/past" element={<PastActivities />} />
        <Route path="/user/reminder" element={<ReminderPage />} />
        <Route path="/user/calendar" element={<CalendarPage />} />

        {/* Venue Flow */}
        <Route path="/services/venue" element={<VenueDetails />} />
        <Route path="/services/venue/select" element={<VenueSelection />} />
        <Route path="/services/venue/confirm" element={<VenueConfirm />} />

        {/* Food Flow */}
        <Route path="/services/food" element={<FoodSupplyDetails />} />
        <Route path="/services/food/select" element={<FoodSelection />} />
        <Route path="/services/food/menu/:id" element={<FoodMenu />} />

        <Route path="/decoration" element={<DecorationDetails />} />
        <Route path="/decorators" element={<DecoratorList />} />
        <Route path="/customize" element={<CustomizeDecoration />} />
        <Route path="/decoration-confirm" element={<DecorationConfirm />} />
      

        {/* Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;