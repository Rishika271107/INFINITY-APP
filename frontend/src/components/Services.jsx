import React from "react";
import {
  Calculator,
  Flower2,
  Bot,
  Camera,
  UtensilsCrossed,
  Shirt,
  MapPin,
  Sparkles
} from "lucide-react";
import "./Services.css";

function Services() {
  const services = [
    {
      title: "VENUE",
      description: "Explore premium venue options",
      icon: <MapPin size={34} />
    },
    {
      title: "FOOD SUPPLY",
      description: "Explore premium food supply options",
      icon: <UtensilsCrossed size={34} />
    },
    {
      title: "DECORATION",
      description: "Explore premium decoration options",
      icon: <Flower2 size={34} />
    },
    {
      title: "FASHION DESIGNING",
      description: "Explore premium fashion designing options",
      icon: <Shirt size={34} />
    },
    {
      title: "PHOTOGRAPHY",
      description: "Explore premium photography options",
      icon: <Camera size={34} />
    },
    {
      title: "TOURIST PLACES",
      description: "Explore premium tourist places options",
      icon: <MapPin size={34} />
    },
    {
      title: "MAKEUP",
      description: "Explore premium makeup options",
      icon: <Sparkles size={34} />
    },
    {
      title: "BUDGET TRACKER",
      description: "Manage your event expenses easily",
      icon: <Calculator size={34} />
    },
    {
      title: "AI HELP",
      description: "Explore premium ai help options",
      icon: <Bot size={34} />
    }
  ];

  return (
    <div className="services-page">
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;