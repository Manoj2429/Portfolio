import React, { useState } from "react";
import "./Certificates.css";

const certificatesData = [
  {
    year: "2024",
    title: "AI/ML Certification",
    tag: "AI/ML",
    tagClass: "tag-aiml",
    provider: "Google for Developers",
    description:
      "Comprehensive certification covering machine learning fundamentals, neural networks, and practical AI applications.",
  },
  {
    year: "2023",
    title: "Full Stack Development",
    tag: "Web Development",
    tagClass: "tag-web",
    provider: "BlackBuck Engineers",
    description:
      "Complete full-stack web development certification covering MERN stack, databases, and deployment strategies.",
  },
  {
    year: "2025",
    title: "AWS Cloud Essentials Practitioner",
    tag: "Cloud Computing",
    tagClass: "tag-cloud",
    provider: "Infosys ICT Academy",
    description:
      "AWS Cloud Essentials Practitioner certification covering core AWS services, security, and deployment strategies.",
  },
  {
    year: "2024",
    title: "Data Analysis with Python",
    tag: "Data Science",
    tagClass: "tag-data",
    provider: "IBM",
    description:
      "Data analysis and visualization using Python, pandas, numpy, and matplotlib for data-driven insights.",
  },
  {
    year: "2025",
    title: "Prompt Engineering, Gen AI",
    tag: "Generative AI",
    tagClass: "tag-genai",
    provider: "BlackBuck Engineers",
    description:
      "Certification in prompt engineering and generative AI tools, focusing on effective AI model interactions.",
  },
  {
    year: "2023",
    title: "RPA with UI Path",
    tag: "Automation",
    tagClass: "tag-rpa",
    provider: "Infosys ICT Academy",
    description:
      "Robotic Process Automation certification focusing on automation workflows and business process optimization.",
  },
];

export default function Certificates() {
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? certificatesData
    : certificatesData.slice(0, 3);

  return (
    <section className="cert-section" id="certificates">
      {/* background blobs */}
      <div className="cert-blob blob-left"></div>
      <div className="cert-blob blob-right"></div>

      <div className="cert-container">
        <div className="cert-title">
          <h2>CERTIFICATES</h2>
          <span></span>
        </div>

        <div className="cert-grid">
          {visibleCertificates.map((cert, index) => (
            <div className="cert-card" key={index}>
              <div className="cert-header">
                <span className="badge">🏅</span>
                <span className="year">{cert.year}</span>
              </div>

              <h3>{cert.title}</h3>
              <span className={`cert-tag ${cert.tagClass}`}>
                {cert.tag}
              </span>

              <h4>{cert.provider}</h4>
              <p>{cert.description}</p>
            </div>
          ))}
        </div>

        <div className="cert-toggle">
          <button onClick={() => setShowAll(!showAll)}>
            {showAll ? "<< Show Less >>" : ">> View More Certificates <<"}
          </button>
        </div>
      </div>
    </section>
  );
}
