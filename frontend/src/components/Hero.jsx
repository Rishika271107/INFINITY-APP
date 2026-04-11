import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import "./Hero.css";

function Hero() {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/role-selection");
  };

  const handleScrollDown = () => {
    const section = document.getElementById("services");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-tagline">PREMIER EVENT MANAGEMENT</p>

        <h1 className="hero-title">
          <span className="hero-line-one">WELCOME TO</span>
          <span className="hero-line-two">INFINITY</span>
        </h1>

        <div className="hero-divider"></div>

        <p className="hero-description">
          Where every celebration becomes an unforgettable masterpiece
        </p>

        <button className="explore-btn" onClick={handleExploreClick}>
          LET’S EXPLORE
        </button>

        <button className="scroll-down-btn" onClick={handleScrollDown}>
          <ChevronDown size={34} strokeWidth={2.2} />
        </button>
      </div>
    </section>
  );
}

export default Hero;