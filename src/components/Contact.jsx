import React, { useEffect, useRef, useState } from "react";

function Contact() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        ([entry]) => setVisible(entry.isIntersecting),
        { root: null, rootMargin: "0px", threshold: 0.2 }
      );
      obs.observe(el);
      return () => obs.disconnect();
    }

    const onScroll = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setVisible(rect.top < window.innerHeight - 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim() && formData.email.trim() && formData.message.trim()) {
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  const containerStyle = {
    maxWidth: 1100,
    margin: "40px auto",
    padding: "2rem",
    backgroundColor: "#00010cff",
    borderRadius: 10,
    textAlign: "center",
    opacity: visible ? 1 : 0,
    transition: "opacity 400ms ease",
  };

  const titleStyle = {
    fontSize: "2.5rem",
    color: "#ffffff",
    marginBottom: "1rem",
    fontWeight: 700,
  };

  const formStyle = {
    maxWidth: 600,
    margin: "2rem auto",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const inputStyle = {
    padding: "0.75rem",
    fontSize: "1rem",
    border: "1px solid #ddd",
    borderRadius: 6,
    fontFamily: "inherit",
  };

  const buttonStyle = {
    padding: "0.75rem 1.5rem",
    fontSize: "1rem",
    backgroundColor: "#f39c12",
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s ease",
  };

  const linkStyle = {
    color: "#f39c12",
    textDecoration: "none",
    fontWeight: "bold",
  };

  const successStyle = {
    padding: "1rem",
    marginTop: "1rem",
    backgroundColor: "#d4edda",
    color: "#155724",
    borderRadius: 6,
    fontWeight: "bold",
  };

  return (
    <section id="contact" ref={ref} style={containerStyle}>
      <h2 style={titleStyle}>Contact 
        <span style={{ 
        color: "orange", fontWeight: "bold"
        }}
        > Us</span></h2>
      
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "1.1rem", color: "#ffffff", marginBottom: "0.5rem" }}>
          Email: <a href="mailto:info@rutechsolutions.com" style={linkStyle}>info@rutechsolutions.com</a>
        </p>
        <p style={{ fontSize: "1rem", color: "#ffffff" }}>
          LinkedIn: <a href="https://linkedin.com/company/rutechsolutions" target="_blank" rel="noopener noreferrer" style={linkStyle}>linkedin.com/company/rutechsolutions</a>
        </p>
        <p style={{ fontSize: "1rem", color: "#ffffff" }}>
          GitHub: <a href="https://github.com/rutechsolutions" target="_blank" rel="noopener noreferrer" style={linkStyle}>github.com/rutechsolutions</a>
        </p>
      </div>

      <form style={formStyle} onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          style={{ ...inputStyle, resize: "none" }}
          required
        />
        <button type="submit" style={buttonStyle} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e67e22"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#f39c12"}>
          Send Message
        </button>
      </form>

      {submitted && <div style={successStyle}>✓ Message sent successfully!</div>}
    </section>
  );
}

export default Contact;