import React from "react";
import './home.css';

function SkillsSection() {
  return (
    <section className="skills-section">
      <h2>Skills</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <div className="skills-list">
        <div className="skill-item">
          <span>UI/UX Design</span>
          <div className="skill-bar"><div className="bar" style={{width: "90%"}}></div></div>
        </div>
        <div className="skill-item">
          <span>Responsive Design</span>
          <div className="skill-bar"><div className="bar" style={{width: "80%"}}></div></div>
        </div>
        <div className="skill-item">
          <span>Web Design</span>
          <div className="skill-bar"><div className="bar" style={{width: "70%"}}></div></div>
        </div>
        <div className="skill-item">
          <span>Mobile App Design</span>
          <div className="skill-bar"><div className="bar" style={{width: "60%"}}></div></div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
