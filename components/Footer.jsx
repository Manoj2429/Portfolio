import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT */}
        <div className="footer-left">
          <h2 className="footer-logo">Manoj Portfolio</h2>
          <p className="footer-text">
            Passionate about building modern Data Science Applications , Gen-AI Applications and continuously
            learning new technologies to create meaningful digital experiences.
          </p>
        </div>

        {/* CENTER */}
        <div className="footer-center">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#certificates">Certificates</a></li>
            <li><a href="#academic">Academic Achievements</a></li>
            <li><a href="#skills">Soft Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-right">
          <h3>Contact</h3>
          <p>📍 Bengaluru, India</p>
          <p>📞 +91 9494025479</p>
          <p>✉️ peruboinamanoj2429@gmail.com</p>

          <div className="footer-socials">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="GitHub">GH</a>
            <a href="#" aria-label="Instagram">IG</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Manoj. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
