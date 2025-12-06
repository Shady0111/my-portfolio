import React, { useEffect, useRef, useState } from "react";
import bgImage from "./Images/home-bg.jpeg";

function Home() {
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

  const handleViewWork = () => {
    const target = document.getElementById("projects");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={ref}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
        url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        textAlign: "center",
        color: "white",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        fontSize: "56px",
        opacity: visible ? 1 : 0,
        transition: "opacity 1s ease-in-out",
      }}
    >
      <h2>Welcome to RUTECH SOLUTIONS</h2>
      <p>We design and develop amazing websites.</p>
      <button
        type="button"
        style={{
          padding: "0.7rem 1.5rem",
          marginTop: "1rem",
          backgroundColor: "rgba(34, 34, 34, 0.03)",
          color: "white",
          border: "2px solid white",
          borderRadius: "5px",
          cursor: "pointer",
          transition: "background-color 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ee540cff")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f7f0f017")}
        onClick={handleViewWork}
      >
        View Our Work
      </button>
    </section>
  );
}

export default Home;