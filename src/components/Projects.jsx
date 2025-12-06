import React, { useEffect, useRef, useState } from "react";

function Projects() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  const projects = [
    { id: "portfolio-website", title: "Portfolio Website", description: "A modern personal portfolio site", link: "#" },
    { id: "ecommerce-store", title: "E-commerce Store", description: "Responsive online store built with React", link: "#" },
    { id: "blog-platform", title: "Blog Platform", description: "Full-featured blogging website", link: "#" }
  ];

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

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        maxWidth: 1500,
        margin: "40px auto",
        padding: "2rem",
        textAlign: "center",
        fontSize: "1.5rem",
        backgroundColor: "#00010cff",
        opacity: visible ? 1 : 0,
        transition: "opacity 1s ease-in-out",
      }}
    >
      <h2><span style={{ color: "orange", fontWeight: "bold"}}>Our</span> Projects</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem",
          marginTop: "2rem",
        }}
      >
        {projects.map((project) => (
          <article
            key={project.id}
            style={{
              background: "#00010cff",
              padding: "1.5rem",
              borderRadius: "8px",
              border: "1px solid #ddd",
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a
              href={project.link}
              style={{
                color: "#f39c12",
                fontWeight: "bold",
                textDecoration: "none",
              }}
              aria-label={`View ${project.title} project`}
            >
              View Project →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;