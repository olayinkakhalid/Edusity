import React, { useState } from 'react';
import './Contact.css';
import msg_icon from '../../assets/msg-icon.png';
import mail_icon from '../../assets/mail-icon.png';
import phone_icon from '../../assets/phone-icon.png';
import location_icon from '../../assets/location-icon.png';
import white_arrow from '../../assets/white-arrow.png';

const Contact = () => {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.target;
    const data = new FormData(form);

    const response = await fetch("https://formspree.io/f/xpwjbywo", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
    }
  };

  return (
    <div className="Contact">
      <div className="contact-col">
        <h3>
          Send us a message
          <img src={msg_icon} alt="message icon" />
        </h3>
        <p>
          Feel free to reach out through the contact form or find our contact
          information below. Your feedback, questions, and suggestions are
          important to us as we strive to provide exceptional service to our
          university community.
        </p>
        <ul>
          <li>
            <img src={mail_icon} alt="mail icon" />
            Contact@AnotherWorld.dev
          </li>
          <li>
            <img src={phone_icon} alt="phone icon" />
            +1 123-456-7890
          </li>
          <li>
            <img src={location_icon} alt="location icon" />
            77 Massachusetts Ave, Cambridge <br />
            MA 02139, United States
          </li>
        </ul>
      </div>

      <div className="contact-col">
        <form onSubmit={handleSubmit}>
          <label>Your name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your mobile number"
            required
          />

          <label>Your Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <label>Write your message here</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>

          <button
            type="submit"
            className="btn dark-btn"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Submit now"}
            <img src={white_arrow} alt="arrow" />
          </button>
        </form>

        {/* Status Messages */}
        {status === "success" && (
          <span className="success-msg">✅ Message sent successfully!</span>
        )}
        {status === "error" && (
          <span className="error-msg">❌ Oops! Something went wrong.</span>
        )}
      </div>
    </div>
  );
};

export default Contact;
