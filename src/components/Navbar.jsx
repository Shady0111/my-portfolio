// ...existing code...
import React from "react";

function Navbar({ activeSection }) {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#00010cff",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const ulStyle = {
    display: "flex",
    listStyle: "none",
    gap: "1rem",
    margin: 0,
    padding: 0,
    alignItems: "center",
  };

  const items = ["home", "about", "projects", "contact"];

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleKey = (e, id) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick(id);
    }
  };

  return (
    <nav style={navStyle} aria-label="Main navigation">
      <h1 style={{ margin: 0, fontSize: "1.5rem", color: "orange" }}>RuTech Solutions</h1>
      <ul style={ulStyle}>
        {items.map((section) => (
          <li key={section} style={{ margin: 0 }}>
            <button
              type="button"
              onClick={() => handleClick(section)}
              onKeyDown={(e) => handleKey(e, section)}
              aria-current={activeSection === section ? "page" : undefined}
              style={{
                background: "transparent",
                border: "none",
                padding: 0,
                color: activeSection === section ? "#f39c12" : "white",
                fontWeight: activeSection === section ? "700" : "600",
                cursor: "pointer",
                textTransform: "capitalize",
              }}
            >
              {section}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
// ...existing code...