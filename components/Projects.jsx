import React, { useState } from "react";
import "./Projects.css";

const PROJECTS_DATA = [
  {
    id: 1,
    category: "Machine Learning",
    title: "Diabetes Prediction",
    description:
      "A user friendly machine learning application to predict diabetes.",
    image: "DSC_0258.JPG",
    tags: ["Python", "Sklearn", "Streamlit", "Pandas", "Numpy"],
    github: "https://github.com/Manoj2429/Manoj2429",
  },
  {
    id: 2,
    category: "GEN AI",
    title: "RAG Application",
    description:
      "An application for retrieving the relevent data from the document according to the user input .",
    image: "DSC_0258.JPG",
    tags: ["Python", "Lang-Chain", "FLASK", "GEN AI","Vector-DB"],
    github: "https://github.com/Manoj2429/Manoj2429",
  },
  {
    id: 3,
    category: "Deep Learning",
    title: "Real-Time Age & Gender Detector",
    description:
      "Detects age and gender from live camera feeds using OpenCV and CNN models.",
    image: "DSC_0258.JPG",
    tags: ["Python", "OpenCV", "CNN", "Flask"],
    github: "https://github.com/Manoj2429/Manoj2429",
  },
  {
    id: 4,
    category: "Machine Learning",
    title: "Customer Churn Prediction",
    description:
      "ML model to predict customer churn using classification techniques.",
    image: "DSC_0258.JPG",
    tags: ["Python", "Scikit-learn", "ML"],
    github: "https://github.com/Manoj2429/Manoj2429",
  },
  {
    id: 5,
    category: "Data Science",
    title: "Stock Market Forecasting",
    description:
      "Time-series Stock Market forecasting using statistical and ML models.",
    image: "DSC_0258.JPG",
    tags: ["Python", "ARIMA", "Time Series","LSTM"],
    github: "https://github.com/Manoj2429/Manoj2429",
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? PROJECTS_DATA
    : PROJECTS_DATA.slice(0, 3);

  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-heading">Projects</h2>
      <div className="projects-line"></div>

      <div className="projects-container">
        {visibleProjects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-img">
              <img src={project.image} alt={project.title} />
            </div>

            <span className="project-badge">{project.category}</span>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tech">
              {project.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>

            <a
              href={project.github}
              className="project-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        ))}
      </div>

      {!showAll && (
        <div className="projects-more">
          <button onClick={() => setShowAll(true)}>
            View More Projects
          </button>
        </div>
      )}
    </section>
  );
}
