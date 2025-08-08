import React, { useState } from "react";
import "./Header.css";
import { BiMenuAltRight } from "react-icons/bi";
import { IoClose } from "react-icons/io5";
import { FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";

const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false);

  const handleMenuClick = () => {
    setMenuOpened(false);
  };

  return (
    <section className="h-wrapper">
      <div className="flexCenter innerWidth paddings h-container">
        {/* logo */}
        <div className="logo-container">
          <img src="./logo5.png" alt="logo" width={100} />
        </div>

        {/* right side buttons */}
        <div className="header-buttons">
          <button className="contact-button">
            <a href="mailto:fiber.tech@communicorefiberinfra.com">Contact Us</a>
          </button>
          <button 
            className="menu-button"
            onClick={() => setMenuOpened(!menuOpened)}
          >
            {menuOpened ? "Close X" : "Menu :"}
          </button>
        </div>

        {/* dropdown menu */}
        {menuOpened && (
          <div className="dropdown-menu">
            <div className="dropdown-content">
              <div className="nav-links">
                <a href="#about-us" onClick={handleMenuClick}>
                  <span>About Us</span>
                  <IoArrowForward />
                </a>
                <a href="#why-choose-us" onClick={handleMenuClick}>
                  <span>Why Choose Us</span>
                  <IoArrowForward />
                </a>
                <a href="#future-roadmap" onClick={handleMenuClick}>
                  <span>Future Roadmap</span>
                  <IoArrowForward />
                </a>
                <a href="#leadership-team" onClick={handleMenuClick}>
                  <span>Leadership Team</span>
                  <IoArrowForward />
                </a>
                <a href="#network-footprint" onClick={handleMenuClick}>
                  <span>Our Areas of Expertise</span>
                  <IoArrowForward />
                </a>
                <a href="#partners" onClick={handleMenuClick}>
                  <span>Our Partners</span>
                  <IoArrowForward />
                </a>
                <a href="#contact-us" onClick={handleMenuClick}>
                  <span>Contact Us</span>
                  <IoArrowForward />
                </a>
              </div>
              
              <div className="social-links">
                <a href="#" className="social-icon" onClick={handleMenuClick}>
                  <FaLinkedin />
                </a>
                <a href="#" className="social-icon" onClick={handleMenuClick}>
                  <FaInstagram />
                </a>
                <a href="#" className="social-icon" onClick={handleMenuClick}>
                  <FaFacebook />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* backdrop for mobile */}
        {menuOpened && (
          <div 
            className="menu-backdrop"
            onClick={() => setMenuOpened(false)}
          />
        )}
      </div>
    </section>
  );
};

export default Header;
