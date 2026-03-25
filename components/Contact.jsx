import React from "react";
import "./Contact.css";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  const openWhatsApp = (event) => {
    event.preventDefault();
    const phone = "916305313849";
    const message = "Hello, I would like to connect.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact-section" id="contact">
      <h2 className="contact-heading">Contact</h2>
      <div className="contact-line"></div>

      <p className="contact-subtext">
        I'm always open to discussing new opportunities, collaborations, or
        just having a chat about Technology and Innovation.
        <br />
        Let's connect!
      </p>

      <div className="contact-wrapper">
        {/* LEFT SIDE */}
        <div className="contact-info">
          <div className="info-item">
            <span className="icon">
              <MapPin size={20} />
            </span>
            <div>
              <h4>Address</h4>
              <p>Ramamurthy Nagar, Bengaluru - 560016</p>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">
              <Phone size={20} />
            </span>
            <div>
              <h4>Call Me</h4>
              <p>+91 6305313849</p>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">
              <Mail size={20} />
            </span>
            <div>
              <h4>Email</h4>
              <p>madhusudhanreddykethari@gmail.com</p>
            </div>
          </div>

          <div className="map-container">
            <iframe
              title="location"
              src="https://www.google.com/maps?q=Ramamurthy%20Nagar%20Bangalore&output=embed"
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-form">
          <form onSubmit={openWhatsApp}>
            <div className="form-row">
              <div>
                <label>Your Name</label>
                <input type="text" />
              </div>

              <div>
                <label>Your Email</label>
                <input type="email" />
              </div>
            </div>

            <div>
              <label>Subject</label>
              <input type="text" />
            </div>

            <div>
              <label>Message</label>
              <textarea rows="6"></textarea>
            </div>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
