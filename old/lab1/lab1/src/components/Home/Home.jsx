import React from "react";
import "./home.css";

function Home() {
  return (
    <div className="home-container">
      {/* Header Section */}
      <header className="header-section">
        <div className="header-content">
          <h1>Katie Reed</h1>
          <p>Web Developer & Designer</p>
          <button className="contact-btn">Contact Me</button>
        </div>
      </header>

      {/* About Me Section */}
      <section className="about-section">
        <h2>About me</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
          veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat.
        </p>
        <button className="download-btn">Download Resume</button>
      </section>

      {/* Skills Section */}
      <section className="skills-section">
        <h2>Skills</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="skills-list">
          <div className="skill-item">
            <span>UI/UX Design</span>
            <div className="skill-bar">
              <div className="bar" style={{ width: "90%" }}></div>
            </div>
          </div>
          <div className="skill-item">
            <span>Responsive Design</span>
            <div className="skill-bar">
              <div className="bar" style={{ width: "80%" }}></div>
            </div>
          </div>
          <div className="skill-item">
            <span>Web Design</span>
            <div className="skill-bar">
              <div className="bar" style={{ width: "70%" }}></div>
            </div>
          </div>
          <div className="skill-item">
            <span>Mobile App Design</span>
            <div className="skill-bar">
              <div className="bar" style={{ width: "60%" }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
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

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="footer-content">
          <div>
            <p>GET IN TOUCH</p>
            <p>email@example.com</p>
            <p>+1 123-456-7890</p>
          </div>
          <button className="contact-btn">Contact Me</button>
          <div className="footer-social">
            <span>© 2025</span>
            <span>
              <a href="#">Twitter</a> | <a href="#">Facebook</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;