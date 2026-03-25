import React from "react";
import "./Home.css";

export default function Home() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">My Portfolio</div>

          <nav className="header-nav">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#certificates">Certificates</a>
            <a href="#achievements">Academic Achievements</a>
            <a href="#projects">Projects</a>
            <a href="#internships">Internships</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section className="home-container" id="home">
      {/* Gradient background blobs */}
      <div className="gradient-blob blob-1"></div>
      <div className="gradient-blob blob-2"></div>

      <div className="home-content">
        {/* LEFT CONTENT */}
        <div className="home-text">
          <h1>
            Hi, I’m <span>P Manoj Kumar</span>
          </h1>

          <h2>
            Aspiring <span>Data Scientist</span> | <span>AI Enthusiast</span>
          </h2>

          <p>
            I’m a passionate learner and fresher with strong interest in
            Data Science , Artificial Intelligence, and Cloud Technologies.
            I love building clean, scalable, and user-friendly applications.
          </p>

          <div className="home-buttons">
            <button onClick={() => scrollToSection("about")}>
              About Me
            </button>

            <button className="outline" onClick={() => scrollToSection("contact")}>
              Contact Me
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="home-image">
          <div className="image-card">
            {/* Replace src later */}
            <img
              src="DSC_0258.JPG"
              alt="Profile"
            />
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
