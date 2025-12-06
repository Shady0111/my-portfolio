import React, { useEffect, useRef, useState } from "react";
import aboutImg from "./Images/about-img.jpeg";

function About() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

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

  const containerStyle = {
    maxWidth: 1500,
    margin: "40px auto",
    padding: 24,
    backgroundColor: "#00010cff",
    borderRadius: 5,
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(10px)",
    transition: "opacity 400ms ease, transform 400ms ease",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#ffffff",
    display: "flex",
    gap: 24,
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
  };

  const imgStyle = {
    minHeight: "100%",
    width: 500,
    height: "auto",
    borderRadius: 5,
    objectFit: "cover",
    flexShrink: 0,
  };

  const textStyle = {
    maxWidth: 750,
    textAlign: "left",
  };

  const titleStyle = {
    margin: "0 0 15px 0",
    fontSize: "2.5rem",
    color: "#ffffff",
    fontWeight: 700,
  };

  const paraStyle = {
    margin: "0 0 12px 0",
    lineHeight: 1.6,
    fontSize: 20,
    color: "#ffffff",
  };

  const skillsStyle = {
    fontStyle: "italic",
    color: "#ffffff",
    margin: 0,
    fontSize: 16,
  };

  return (
    <section id="about" ref={ref} style={containerStyle}>
      <img src={aboutImg} alt="About RUTECH SOLUTIONS" style={imgStyle} />
      <div style={textStyle}>
        <h2 style={titleStyle}>About <span style={{ color: "orange", fontWeight: "bold"}}>Us</span></h2>
        <p style={paraStyle}>
          RUTECH SOLUTIONS is a tech company focused on creating beautiful,
          responsive, and user-friendly websites. We specialize in React and
          modern web technologies.
        </p>
        <p style={skillsStyle}>
          Skills: React, HTML, CSS, JavaScript, Responsive Design
        </p>
      </div>
    </section>
  );
}

export default About;