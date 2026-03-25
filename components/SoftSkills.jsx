import React from "react";
import "./SoftSkills.css";

const softSkills = [
  {
    title: "Leadership",
    icon: "https://cdn-icons-png.flaticon.com/512/4149/4149653.png",
  },
  {
    title: "Communication",
    icon: "https://cdn-icons-png.flaticon.com/512/3050/3050525.png",
  },
  {
    title: "Time Management",
    icon: "https://cdn-icons-png.flaticon.com/512/2784/2784459.png",
  },
  {
    title: "Problem Solving",
    icon: "https://cdn-icons-png.flaticon.com/512/4341/4341139.png",
  },
  {
    title: "Multitasking",
    icon: "https://cdn-icons-png.flaticon.com/512/4149/4149680.png",
  },
];

export default function SoftSkills() {
  return (
    <section className="softskills-section" id="soft-skills">
      {/* Background blobs */}
      <div className="softskills-blob blob-left"></div>
      <div className="softskills-blob blob-right"></div>

      <div className="softskills-container">
        <div className="softskills-title">
          <h2>Soft Skills</h2>
          <span></span>
        </div>

        <div className="softskills-grid">
          {softSkills.map((skill, index) => (
            <div className="softskill-card" key={index}>
              <img src={skill.icon} alt={skill.title} />
              <p>{skill.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
