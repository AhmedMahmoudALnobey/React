import React from "react";
import "./home.css";

function Footer() {
  return (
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
  );
}

export default Footer;
