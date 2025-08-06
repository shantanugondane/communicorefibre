import React from "react";
import "./WhyChooseUs.css";
import { motion } from "framer-motion";
import { 
  MdSupport, 
  MdSpeed, 
  MdNetworkCheck, 
  MdEngineering,
  MdLocationOn,
  MdVerified,
  MdHandshake,
  MdPerson,
  MdGroups
} from "react-icons/md";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <MdSupport />,
      title: "24x7 Operational Support",
      description: "Round-the-clock technical support and monitoring"
    },
    {
      icon: <MdSpeed />,
      title: "Rapid Field Team Deployment",
      description: "Quick response times with skilled field teams"
    },
    {
      icon: <MdNetworkCheck />,
      title: "99.9% Network Uptime",
      description: "Reliable network infrastructure with minimal downtime"
    },
    {
      icon: <MdEngineering />,
      title: "Experienced Technical Staff",
      description: "Highly qualified professionals with industry expertise"
    },
    {
      icon: <MdLocationOn />,
      title: "Strategic Metro Presence",
      description: "Strategic locations across major metropolitan areas"
    },
    {
      icon: <MdVerified />,
      title: "Proven Expertise",
      description: "Decades of experience in Telecom Operations"
    },
    {
      icon: <MdHandshake />,
      title: "Trusted Partners",
      description: "Long-standing relationships with top industry players"
    },
    {
      icon: <MdPerson />,
      title: "Customer-Focused Solutions",
      description: "Tailored services for unique customer requirements"
    },
    {
      icon: <MdGroups />,
      title: "Highly Qualified Teams",
      description: "Skilled teams associated with the organization"
    }
  ];

  return (
    <section id="why-choose-us" className="why-choose-wrapper">
      <div className="paddings innerWidth why-choose-container">
        <motion.div
          initial={{ y: "2rem", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 2,
            type: "ease-in",
          }}
          className="why-choose-header"
        >
          <span className="orangeText">Why Choose Us</span>
          <span className="primaryText">Excellence in Every Service</span>
          <span className="secondaryText">
            We deliver exceptional telecom infrastructure solutions with proven expertise, 
            reliable support, and customer-focused approaches that set us apart in the industry.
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
          className="reasons-grid"
        >
          {reasons.map((reason, index) => (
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
              className="reason-card"
            >
              <div className="reason-icon">
                {reason.icon}
              </div>
              <div className="reason-content">
                <h3 className="reason-title">{reason.title}</h3>
                <p className="reason-description">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs; 