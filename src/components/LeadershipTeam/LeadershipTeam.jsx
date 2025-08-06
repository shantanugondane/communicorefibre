import React from "react";
import "./LeadershipTeam.css";
import { motion } from "framer-motion";
import { 
  MdPerson, 
  MdEngineering, 
  MdBusiness, 
  MdSchool,
  MdWork,
  MdStar
} from "react-icons/md";

const LeadershipTeam = () => {
  const teamMembers = [
    {
      name: "Chandrasen Atak",
      role: "CEO",
      qualification: "Graduate/MBA- Business Management",
      experience: "25+ years",
      icon: <MdPerson />,
      description: "Leading the company with strategic vision and business management expertise"
    },
    {
      name: "Satish Gujar",
      role: "GM- Operation & Maintenance",
      qualification: "Graduate Hardware Solution",
      experience: "17+ Years",
      icon: <MdEngineering />,
      description: "Overseeing operations and maintenance with extensive hardware expertise"
    },
    {
      name: "Supriya Jain",
      role: "Account Manager",
      qualification: "Account",
      experience: "10 years",
      icon: <MdBusiness />,
      description: "Managing accounts and financial operations"
    },
    {
      name: "Tanveer",
      role: "Manager- Operation & Maintenance",
      qualification: "Experienced Professional",
      experience: "10+ Years",
      icon: <MdEngineering />,
      description: "Specialized in operational excellence and maintenance management"
    },
    {
      name: "Om Atak",
      role: "Director",
      qualification: "BTech- Computer Science",
      experience: "2 Years",
      icon: <MdPerson />,
      description: "Driving technological innovation and strategic direction"
    },
    {
      name: "Bhavesh Thakur",
      role: "Director",
      qualification: "Graduate- MBA in Finance",
      experience: "4 Years",
      icon: <MdBusiness />,
      description: "Leading financial strategy and corporate governance"
    }
  ];

  return (
    <section id="leadership-team" className="leadership-wrapper">
      <div className="paddings innerWidth leadership-container">
        <motion.div
          initial={{ y: "2rem", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 2,
            type: "ease-in",
          }}
          className="leadership-header"
        >
          <span className="orangeText">Leadership Team</span>
          <span className="primaryText">Meet Our Executive Leadership</span>
          <span className="secondaryText">
            Our experienced leadership team brings together decades of combined expertise 
            in telecom infrastructure, business management, and technological innovation 
            to drive Communicore's success.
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
          className="team-grid"
        >
          {teamMembers.map((member, index) => (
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
              className="team-card"
            >
              <div className="member-avatar">
                <div className="avatar-icon">
                  {member.icon}
                </div>
                <div className="experience-badge">
                  <MdStar />
                  <span>{member.experience}</span>
                </div>
              </div>
              
              <div className="member-info">
                <h3 className="member-name">{member.name}</h3>
                <h4 className="member-role">{member.role}</h4>
                <div className="member-details">
                  <div className="detail-item">
                    <MdSchool className="detail-icon" />
                    <span className="detail-label">Qualification:</span>
                    <span className="detail-value">{member.qualification}</span>
                  </div>
                  <div className="detail-item">
                    <MdWork className="detail-icon" />
                    <span className="detail-label">Experience:</span>
                    <span className="detail-value">{member.experience}</span>
                  </div>
                </div>
                <p className="member-description">{member.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LeadershipTeam; 