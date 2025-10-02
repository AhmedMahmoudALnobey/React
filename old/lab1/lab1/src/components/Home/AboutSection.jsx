import React from "react";
import Button from 'react-bootstrap/Button';
import './home.css';

function AboutSection() {
  return (
    <section className="about-section">
      <h2>About me</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      <Button variant="dark" className="download-btn">Download Resume</Button>
    </section>
  );
}

export default AboutSection;
