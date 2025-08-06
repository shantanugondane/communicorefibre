import React from "react";
import "./AboutUs.css";
import { motion } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation.jsx";

const AboutUs = () => {
  const { elementRef: headerRef, isVisible: isHeaderVisible } = useScrollAnimation();
  const { elementRef: detailsRef, isVisible: isDetailsVisible } = useScrollAnimation();

  return (
    <section id="about-us" className="about-wrapper">
      <div className="paddings innerWidth about-container">
        {/* full width content */}
        <div className="about-content">
          <motion.div
            ref={headerRef}
            initial={{ y: "2rem", opacity: 0 }}
            animate={isHeaderVisible ? { y: 0, opacity: 1 } : { y: "2rem", opacity: 0 }}
            transition={{
              duration: 2,
              type: "ease-in",
            }}
            className="about-header"
          >
            <span className="orangeText">About Us</span>
            <div className="company-name">
              <span className="primaryText">Communicore FiberInfra Pvt Ltd</span>
            </div>
            <div className="company-description">
              <span className="secondaryText">
                Communicore FiberInfra Pvt Ltd is a leading provider of telecom infrastructure solutions, 
                specializing in dark fiber leasing, telecom civil construction, and rapid field support 
                services across India. Established in 2015, we have a vision to enable seamless connectivity 
                by building and maintaining robust Optical Fiber Networks.
              </span>
            </div>
          </motion.div>

          <motion.div
            ref={detailsRef}
            initial={{ y: "2rem", opacity: 0 }}
            animate={isDetailsVisible ? { y: 0, opacity: 1 } : { y: "2rem", opacity: 0 }}
            transition={{
              duration: 2,
              type: "ease-in",
              delay: 0.2,
            }}
            className="about-details"
          >
            <div className="detail-item">
              <span className="detail-label">Established:</span>
              <span className="detail-value">2015</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Key Management Team:</span>
              <span className="detail-value">Over 27 years of experience in Network Infrastructure & Operations Maintenance</span>
            </div>

            <div className="detail-item">
              <span className="detail-label">Core Services:</span>
              <span className="detail-value">Leasing a Dark Fiber, Building Telecom Infrastructure, Provisioning of FRT's (Fault Restoration Team), Technical Consultancies and Network Designing, Liasoning</span>
            </div>

            <div className="detail-item">
              <span className="detail-label">Area of Operation:</span>
              <span className="detail-value">Mumbai, Navi Mumbai, Thane, Pune, Nasik</span>
            </div>

            <div className="detail-item">
              <span className="detail-label">Mission:</span>
              <span className="detail-value">Deliver top-tier Telecom Infrastructure solutions, set benchmarks in reliability & innovation</span>
            </div>

            <div className="detail-item">
              <span className="detail-label">Vision:</span>
              <span className="detail-value">To be the preferred partner for Telecom and connectivity solutions across India</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs; 