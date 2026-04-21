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

// Decoration Pages
import DecorationDetails from "./pages/DecorationDetails";
import DecoratorList from "./pages/DecorationList";
import CustomizeDecoration from "./pages/CustomizeDecoration";
import DecorationConfirm from "./pages/DecorationConfirm";

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/role-selection" element={<RoleSelection />} />

        {/* User Auth Routes */}
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/signup" element={<UserSignup />} />

        {/* User Dashboard */}
        <Route path="/user/home" element={<UserDashboard />} />

        {/* User Feature Pages */}
        <Route path="/user/budget-tracker" element={<BudgetTracker />} />
        <Route path="/user/past" element={<PastActivities />} />
        <Route path="/user/reminder" element={<ReminderPage />} />
        <Route path="/user/calendar" element={<CalendarPage />} />

        {/* Venue Routes */}
        <Route path="/services/venue" element={<VenueDetails />} />
        <Route path="/services/venue/select" element={<VenueSelection />} />
        <Route path="/services/venue/confirm" element={<VenueConfirm />} />

        {/* Food Routes */}
        <Route path="/services/food" element={<FoodSupplyDetails />} />
        <Route path="/services/food/select" element={<FoodSelection />} />
        <Route path="/services/food/menu/:id" element={<FoodMenu />} />

        {/* Decoration Routes */}
        <Route path="/services/decoration" element={<DecorationDetails />} />
        <Route
          path="/services/decoration/decorators"
          element={<DecoratorList />}
        />
        <Route
          path="/services/decoration/customize"
          element={<CustomizeDecoration />}
        />
        <Route
          path="/services/decoration/confirm"
          element={<DecorationConfirm />}
        />

        {/* Fallback Route */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;