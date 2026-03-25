import React from "react";
import "./AcademicAchievements.css";

const achievements = [
  {
    icon: "🏆",
    title: "Winner in Paper Presentation",
    year: "2021",
    description:
      "Won 1st Prize in College Paper Presentation Competition on World Emerging Computer Technologies.",
  },
  {
    icon: "🎖️",
    title: "Best Project Award",
    year: "2025",
    description:
      'Won 1st Prize in College Mini Project EXPO for Project "Diabetes Prediction".',
  },
  {
    icon: "🥇",
    title: "College Level Technical Symposium",
    year: "2024, 2025",
    points: [
      'Received Best Project Paper Award in 2025 for project "Diabetes Prediction" from Amrita Sai Institute of Science & Technology.',
      'Received Best Project Paper Award in 2026 for project "Churn Prediction" from MVR College .',
      
    ],
  },
];

export default function AcademicAchievements() {
  return (
    <section className="achievements-section" id="achievements">
      {/* background blobs */}
      <div className="ach-blob blob-left"></div>
      <div className="ach-blob blob-right"></div>

      <div className="ach-container">
        {/* TITLE */}
        <div className="ach-title">
          <h2>
            Academic <span>Achievements</span>
          </h2>
          <span className="underline"></span>
        </div>

        {/* CARDS */}
        <div className="ach-list">
          {achievements.map((item, index) => (
            <div className="ach-card" key={index}>
              <div className="ach-icon">{item.icon}</div>

              <div className="ach-content">
                <h3>{item.title}</h3>

                {item.description && <p>{item.description}</p>}

                {item.points && (
                  <ul>
                    {item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="ach-year">{item.year}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
