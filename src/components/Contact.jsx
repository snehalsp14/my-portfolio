import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrapper">
        
        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h1>Contact Me</h1>
          <p>
            Have a project in mind, a backend role opportunity, or just want to connect? Feel free to reach out.
          </p>
        </div>

        <div className="contact-content">
          {/* Left Column: Direct Contact Details */}
          <div className="contact-info">
            <div className="info-card">
              <span className="info-tag">EMAIL</span>
              <h4>Direct Inbox</h4>
              <p>snehalpratappatil@gmail.com</p>
            </div>

            <div className="info-card">
              <span className="info-tag">LOCATION</span>
              <h4>Based In</h4>
              <p>Maharashtra, India (Open to Remote &amp; On-site)</p>
            </div>

            <div className="info-card">
              <span className="info-tag">AVAILABILITY</span>
              <h4>Work Status</h4>
              <p>Available for PHP / Laravel / Yii2 &amp; Full Stack opportunities</p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-card">
            <h3>Send a Message</h3>
            <form className="styled-contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
