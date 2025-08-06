import React from "react";
import "./NetworkFootprint.css";
import { motion } from "framer-motion";
import { 
  MdLocationOn, 
  MdNetworkCheck,
  MdSpeed,
  MdSignalCellular4Bar
} from "react-icons/md";

const NetworkFootprint = () => {
  const locations = [
    {
      name: "Mumbai",
      state: "Maharashtra",
      description: "Financial capital with high-speed fiber connectivity and enterprise solutions",
      svg: "/Mumbai_area_locator_map.svg",
      services: ["Fiber Internet", "Enterprise Solutions", "Data Centers"],
      icon: <MdLocationOn />,
      status: "Active"
    },
    {
      name: "Pune",
      state: "Maharashtra", 
      description: "IT hub with advanced telecom infrastructure and business connectivity",
      svg: "/Pune_in_Maharashtra_(India).svg",
      services: ["Business Internet", "Cloud Connectivity", "Managed Services"],
      icon: <MdNetworkCheck />,
      status: "Active"
    },
    {
      name: "Nashik",
      state: "Maharashtra",
      description: "Growing industrial city with reliable telecom services and network coverage",
      svg: "/Nashik_in_Maharashtra_(India).svg", 
      services: ["Industrial Internet", "Network Solutions", "Support Services"],
      icon: <MdSpeed />,
      status: "Active"
    },
    {
      name: "Goa",
      state: "Goa",
      description: "Tourist destination with modern telecom infrastructure and hospitality solutions",
      svg: "/Goa_map_for_WLM-IN.svg",
      services: ["Hospitality Internet", "Tourism Solutions", "Residential Services"],
      icon: <MdSignalCellular4Bar />,
      status: "Active"
    }
  ];

  return (
    <section id="network-footprint" className="footprint-wrapper">
      <div className="paddings innerWidth footprint-container">
        <motion.div
          initial={{ y: "2rem", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 2,
            type: "ease-in",
          }}
          className="footprint-header"
        >
          <span className="orangeText">Network Footprint</span>
          <span className="primaryText">Our Service Locations</span>
          <span className="secondaryText">
            We provide high-quality telecom services across key locations in Maharashtra and Goa, 
            ensuring reliable connectivity and exceptional customer support.
          </span>
        </motion.div>

        <motion.div
          initial={{ y: "2rem", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 2,
            type: "ease-in",
            delay: 0.2,
          }}
          className="footprint-summary"
        >
          <div className="summary-card">
            <h3>Network Coverage</h3>
            <div className="coverage-stats">
              <div className="stat-item">
                <span className="stat-number">4</span>
                <span className="stat-label">Cities</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2</span>
                <span className="stat-label">States</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: "2rem", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 2,
            type: "ease-in",
            delay: 0.4,
          }}
          className="locations-grid"
        >
          {locations.map((location, index) => (
            <motion.div
              key={index}
              initial={{ y: "2rem", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                type: "ease-in",
                delay: index * 0.1,
              }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="location-card"
            >
              <div className="location-map">
                <img 
                  src={location.svg} 
                  alt={`${location.name} map`}
                  className="map-image"
                />
                <div className="location-overlay">
                  <div className="location-icon">
                    {location.icon}
                  </div>
                  <div className="status-badge">
                    <span className="status-dot"></span>
                    {location.status}
                  </div>
                </div>
              </div>
              
              <div className="location-info">
                <div className="location-header">
                  <h3 className="location-name">{location.name}</h3>
                  <span className="location-state">{location.state}</span>
                </div>
                
                <p className="location-description">{location.description}</p>
                
                <div className="services-list">
                  <h4>Services Available:</h4>
                  <ul>
                    {location.services.map((service, serviceIndex) => (
                      <li key={serviceIndex}>{service}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default NetworkFootprint; 