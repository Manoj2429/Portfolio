import React from "react";
import "./About.css";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* SECTION TITLE */}
        <div className="about-title">
          <h2>About</h2>
          <span></span>
        </div>

        {/* DESCRIPTION */}
        <p className="about-description">
          Highly motivated student with a strong desire to take on new
          challenges. Adaptable, quick learner, and passionate about applying
          technical knowledge to real-world problems while continuously
          improving skills.
        </p>

        {/* CONTENT GRID */}
        <div className="about-content">
          
          {/* IMAGE */}
          <div className="about-image">
            <img
              src="DSC_0258.JPG"
              alt="Profile"
            />
          </div>

          {/* DETAILS */}
          <div className="about-details">
            <h3>B.Tech Graduate in Computer Science and Engineering</h3>

            <p>
              Completed Bachelor of Technology in Computer Science and
              Engineering with specialization in
              <strong> Data Science </strong> at Amrita Sai Institute Of Science & Technology.
            </p>

            <div className="about-info">
              <div><span>D.O.B:</span> 29 June 2005</div>
              <div><span>Age:</span> 21</div>

              <div><span>Email:</span> peruboinamanoj2429@gmail.com</div>
              <div><span>Degree:</span> B.Tech</div>

              <div><span>Phone:</span> +91 9494025479</div>
              <div><span>Specialization:</span> Data Science </div>

              <div><span>City:</span> Bengaluru, India</div>
              <div><span>Freelance:</span> Available</div>

              <div><span>Intermediate:</span> RK juniour College Guntur </div>
              <div><span>School:</span> ZPHS High School Narnrpadu</div>
            </div>

            <a
              href="/PERUBOINA_MANOJ_KUMAR_Resume1.pdf"
              className="resume-btn"
              download
            >
              Download My Resume (PDF)
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
