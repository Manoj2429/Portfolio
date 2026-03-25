import React, { useState } from "react";
import "./Internships.css";

const INTERNSHIPS = [
  {
    title: "Web Development Internship",
    description:
      "Worked on live projects using React and modern frameworks.",
    company: "RevonextSoft Technologies",
    duration: "Dec 2025 - Feb 2026",
    location: "Bengaluru, India",
    highlights: [
      "Built responsive UI screens and reusable components for a client portal.",
      "Integrated REST APIs and handled error states with clean UX patterns.",
      "Collaborated with a 6-member team using Git and agile sprints."
    ],
    tech: ["React", "Django", "Gen AI", "MongoDB", "Git"]
  },
  {
    title: "Data Science Internship",
    description:
      "Got hands-on experience in machine learning, deep learning, and data analysis.",
    company: "AI Varient",
    duration: "Nov 2025 - Jan 206",
    location: "Remote",
    highlights: [
      "Trained and evaluated ML models using real-world datasets.",
      "Performed feature engineering and data preprocessing to improve accuracy.",
      "Documented findings and presented results to mentors."
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib","ML Algorithems","DL Algoritems"]
  },
  {
    title: "Python Full Stack Web Development Internship",
    description:
      "Working on Python, Django, FastAPI, and SQL database management by building scalable apps.",
    company: "SkillDzire",
    duration: "Jul 2024 - Sep 2024",
    location: "Remote",
    highlights: [
      "Created ML Models and integrated them with frontend screens.",
      "Build ML Models and DL Models for predictions and used streamlit for user interface.",
      "Got Hands On Experiance about Model building, Model Selection and Model Evaluation."
    ],
    tech: ["Python","ML Models", "Django", "FastAPI", "Scikit Learn","MatplotLib", "Docker"]
  },
];

export default function Internships() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleCard = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="internships-section" id="internships">
      <h2 className="internships-heading">Internships</h2>
      <div className="internships-line"></div>

      <p className="internships-subtitle">
        Exploring the exciting opportunities to learn, grow, and work on real
        projects.
      </p>

      <div className="internships-container">
        {INTERNSHIPS.map((item, index) => (
          <div
            className={`internship-card ${openIndex === index ? "is-open" : ""}`}
            key={index}
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <button
              type="button"
              onClick={() => toggleCard(index)}
              aria-expanded={openIndex === index}
              aria-controls={`internship-details-${index}`}
            >
              {openIndex === index ? "Hide Experience" : "View My Experience"}
            </button>

            <div
              id={`internship-details-${index}`}
              className="internship-details"
              aria-hidden={openIndex !== index}
            >
              <div className="detail-row">
                <span>Company:</span>
                <strong>{item.company}</strong>
              </div>
              <div className="detail-row">
                <span>Duration:</span>
                <strong>{item.duration}</strong>
              </div>
              <div className="detail-row">
                <span>Location:</span>
                <strong>{item.location}</strong>
              </div>

              <div className="detail-block">
                <h4>Key Highlights</h4>
                <ul>
                  {item.highlights.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="detail-block">
                <h4>Tech Stack</h4>
                <div className="tech-tags">
                  {item.tech.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
