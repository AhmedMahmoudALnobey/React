import React from "react";
import Button from 'react-bootstrap/Button';
import './home.css';

function HeaderSection() {
  return (
    <header className="header-section">
      <div className="header-content">
        <h1>Katie Reed</h1>
        <p>Web Developer & Designer</p>
        <Button variant="outline-light" className="contact-btn">Contact Me</Button>
      </div>
    </header>
  );
}

export default HeaderSection;
