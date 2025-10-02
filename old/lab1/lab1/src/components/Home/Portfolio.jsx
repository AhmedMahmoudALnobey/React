import React from "react";
import "./home.css";

function Portfolio() {
  return (
    <section className="portfolio-section">
      <h2>Portfolio</h2>
      <div className="portfolio-grid">
        <div className="portfolio-item">Web Design</div>
        <div className="portfolio-item">Mobile Design</div>
        <div className="portfolio-item">Logo Design</div>
        <div className="portfolio-item">Web Application Development</div>
        <div className="portfolio-item">Mobile Application Development</div>
        <div className="portfolio-item">PWA Development</div>
      </div>
    </section>
  );
}

export default Portfolio;
