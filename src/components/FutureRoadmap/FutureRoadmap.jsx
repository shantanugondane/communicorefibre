import React from "react";
import "./FutureRoadmap.css";
import { motion } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation.jsx";
import { 
  MdNetworkCheck, 
  MdBusiness, 
  MdEngineering, 
  MdLocationOn, 
  MdWeb, 
  MdSecurity 
} from "react-icons/md";

const FutureRoadmap = () => {
  const { elementRef: headerRef, isVisible: isHeaderVisible } = useScrollAnimation();
  const { elementRef: gridRef, isVisible: isGridVisible } = useScrollAnimation();

  const roadmapItems = [
    {
      icon: <MdNetworkCheck />,
      title: "Network Expansion",
      description: "Expand our fiber network coverage across major cities and emerging markets.",
      details: [
        "Mumbai build-out completion",
        "Pune, Nashik, Nagpur, and Surat expansion",
        "Target emerging smart cities",
        "Tier-2 data center hubs in Maharashtra and Gujarat"
      ]
    },
    {
      icon: <MdBusiness />,
      title: "Business Development",
      description: "Strengthen partnerships and expand service offerings to new market segments.",
      details: [
        "Strategic partnerships with major telecom operators",
        "Enterprise customer acquisition",
        "Government and institutional contracts",
        "International market entry preparation"
      ]
    },
    {
      icon: <MdEngineering />,
      title: "Technology Innovation",
      description: "Invest in cutting-edge technology and infrastructure modernization.",
      details: [
        "5G-ready infrastructure deployment",
        "Smart city solutions integration",
        "IoT and edge computing capabilities",
        "Advanced monitoring and automation systems"
      ]
    },
    {
      icon: <MdLocationOn />,
      title: "Geographic Expansion",
      description: "Extend our presence to new regions and establish regional hubs.",
      details: [
        "Mumbai build-out completion",
        "Pune, Nashik, Nagpur, and Surat expansion",
        "Target emerging smart cities",
        "Tier-2 data center hubs in Maharashtra and Gujarat"
      ]
    },
    {
      icon: <MdWeb />,
      title: "Branding & Digital Presence",
      description: "Develop corporate website and digital platforms for service visibility.",
      details: [
        "Corporate website and digital platforms",
        "Service visibility and customer acquisition",
        "Market as reliable last-mile + dark fiber partner",
        "Enhanced brand recognition in telecom sector"
      ]
    },
    {
      icon: <MdSecurity />,
      title: "Compliance & Licensing",
      description: "Maintain all DoT and TRAI compliance standards with proper licensing.",
      details: [
        "DoT and TRAI compliance standards",
        "IP-1 license upgrades or new category licenses",
        "RoW compliant and documented routes",
        "Government/tender participation readiness"
      ]
    }
  ];

  return (
    <section id="future-roadmap" className="roadmap-wrapper">
      <div className="paddings innerWidth roadmap-container">
        <motion.div
          ref={headerRef}
          initial={{ y: "2rem", opacity: 0 }}
          animate={isHeaderVisible ? { y: 0, opacity: 1 } : { y: "2rem", opacity: 0 }}
          transition={{
            duration: 2,
            type: "ease-in",
          }}
          className="roadmap-header"
        >
          <span className="orangeText">Future Roadmap</span>
          <span className="primaryText">Strategic Vision & Growth Plans</span>
          <span className="secondaryText">
            Our comprehensive roadmap outlines the strategic initiatives and expansion plans 
            that will position Communicore as a leading telecom infrastructure provider across India.
          </span>
        </motion.div>

        <motion.div
          ref={gridRef}
          initial={{ y: "2rem", opacity: 0 }}
          animate={isGridVisible ? { y: 0, opacity: 1 } : { y: "2rem", opacity: 0 }}
          transition={{
            duration: 2,
            type: "ease-in",
            delay: 0.2,
          }}
          className="roadmap-grid"
        >
          {roadmapItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ y: "2rem", opacity: 0 }}
              animate={isGridVisible ? { y: 0, opacity: 1 } : { y: "2rem", opacity: 0 }}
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
              className="roadmap-card"
            >
              <div className="roadmap-icon">
                {item.icon}
              </div>
              <div className="roadmap-content">
                <h3 className="roadmap-title">{item.title}</h3>
                <p className="roadmap-description">{item.description}</p>
                <ul className="roadmap-details">
                  {item.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="roadmap-detail-item">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FutureRoadmap; 