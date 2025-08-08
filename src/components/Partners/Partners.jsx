import React from "react";
import './Partners.css'

const Partners = () => {
  const partners = [
    {
      name: "BSNL",
      logo: "./Bharat_Sanchar_Nigam_Limited-Logo.wine.png",
      alt: "BSNL Logo"
    },
    {
      name: "GPX India",
      logo: "./1630622028204.jpeg",
      alt: "GPX India Logo"
    },
    {
      name: "Equinix",
      logo: "./Equinix_logo.svg.png",
      alt: "Equinix Logo"
    },
    {
      name: "Company 4",
      logo: "./idZZj5J9DD_logos.jpeg",
      alt: "Partner Company Logo"
    },
    {
      name: "Company 5",
      logo: "./images (2).png",
      alt: "Partner Company Logo"
    },
    {
      name: "PowerGrid",
      logo: "./powergrid-logo-png_seeklogo-386972.png",
      alt: "PowerGrid Logo"
    },
    {
      name: "RailTel",
      logo: "./RailTel-Preview.png",
      alt: "RailTel Logo"
    },
    {
      name: "Sify",
      logo: "./Sify.png",
      alt: "Sify Logo"
    }
  ];

  return (
    <section id="partners" className="partners-wrapper">
      <div className="paddings innerWidth partners-container">
        <div className="partners-header">
          <h2>Our Key Partners</h2>
          <p>We collaborate with industry leaders to deliver exceptional services</p>
        </div>
        
        <div className="partners-grid">
          {partners.map((partner, index) => (
            <div key={index} className="partner-item">
              <img 
                src={partner.logo} 
                alt={partner.alt}
                title={partner.name}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners; 