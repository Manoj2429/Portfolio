import React from "react";
import "./Skills.css";

const skills = [
  { name: "HTML", icon: "https://cdn-icons-png.flaticon.com/512/732/732212.png" },
  { name: "CSS", icon: "https://cdn-icons-png.flaticon.com/512/732/732190.png" },
  { name: "JavaScript", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png" },
  { name: "React JS", icon: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png" },
  { name: "Python", icon: "https://logo.svgcdn.com/devicon/python-original.svg" },
  { name: "NumPy", icon: "https://logo.svgcdn.com/devicon/numpy-original.svg" },
  { name: "Pandas", icon: "https://logo.svgcdn.com/devicon/pandas-original.svg" },
  { name: "Data Science", icon: "https://icons.iconarchive.com/icons/simpleicons-team/simple/128/jupyter-icon.png" },
  { name: "Machine Learning", icon: "https://icons.iconarchive.com/icons/simpleicons-team/simple/128/scikitlearn-icon.png" },
  { name: "Deep Learning", icon: "https://logo.svgcdn.com/devicon/tensorflow-original.svg" },
  { name: "NLP", icon: "https://icons.iconarchive.com/icons/simpleicons-team/simple/128/spacy-icon.png" },
  { name: "Generative AI", icon: "https://icons.iconarchive.com/icons/simpleicons-team/simple/128/openai-icon.png" },
  { name: "Agentic AI", icon: "https://api.iconify.design/simple-icons:langchain.svg" },
  { name: "SQL", icon: "https://cdn-icons-png.flaticon.com/512/4248/4248443.png" },
  { name: "AWS Cloud", icon: "https://cdn-icons-png.flaticon.com/512/873/873120.png" },
  { name: "Google Cloud", icon: "https://cdn-icons-png.flaticon.com/512/300/300221.png" },

  { name: "ChatGPT", icon: "https://cdn-icons-png.flaticon.com/512/12222/12222560.png" },
  { name: "Firebase", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968914.png" },
  { name: "Copilot", icon: "https://cdn-icons-png.flaticon.com/512/906/906324.png" },
  { name: "Git", icon: "https://cdn-icons-png.flaticon.com/512/733/733553.png" },
  { name: "UiPath", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968875.png" },
  { name: "Netlify", icon: "https://cdn-icons-png.flaticon.com/512/873/873107.png" },
  { name: "Vercel", icon: "https://cdn-icons-png.flaticon.com/512/5969/5969044.png" },
  { name: "Scikit-Learn", icon: "https://icons.iconarchive.com/icons/simpleicons-team/simple/128/scikitlearn-icon.png" },

  { name: "TensorFlow", icon: "https://logo.svgcdn.com/devicon/tensorflow-original.svg" },
  { name: "Bootstrap", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968672.png" },
  { name: "Canva", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png" },
  { name: "Premiere Pro", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968525.png" },
  { name: "CapCut", icon: "https://cdn-icons-png.flaticon.com/512/906/906343.png" },
  { name: "Lightroom", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968520.png" },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      {/* Background blobs */}
      <div className="skills-blob blob-left"></div>
      <div className="skills-blob blob-right"></div>

      <div className="skills-container">
        <div className="skills-title">
          <h2>Skills</h2>
          <span></span>
          <h3>Technical Skills & Tools</h3>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <img src={skill.icon} alt={skill.name} />
              <p>{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
