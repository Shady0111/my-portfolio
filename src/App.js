// ...existing code...
import React, { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const observerRef = useRef(null);

  useEffect(() => {
    const ids = ["home", "about", "projects", "contact"];
    const options = { root: null, rootMargin: "0px", threshold: 0.5 };

    const callback = (entries) => {
      // find the intersecting entry with largest intersectionRatio
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible && visible.target.id) {
        setActiveSection((prev) => (prev !== visible.target.id ? visible.target.id : prev));
      }
    };

    if ("IntersectionObserver" in window) {
      observerRef.current = new IntersectionObserver(callback, options);
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observerRef.current.observe(el);
      });
    } else {
      // Fallback: simple scroll listener if IntersectionObserver not available
      const onScroll = () => {
        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5) {
            setActiveSection((prev) => (prev !== id ? id : prev));
            break;
          }
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }

    // ensure initial detection (in case sections already visible)
    const timer = setTimeout(() => {
      // trigger callback by checking current entries via getBoundingClientRect
      callback(
        ids
          .map((id) => {
            const el = document.getElementById(id);
            if (!el) return null;
            const rect = el.getBoundingClientRect();
            // create a minimal entry-like object for initial detection
            return {
              target: el,
              isIntersecting: rect.top < window.innerHeight && rect.bottom > 0,
              intersectionRatio: Math.max(0, Math.min(1, (window.innerHeight - Math.abs(rect.top)) / window.innerHeight)),
            };
          })
          .filter(Boolean)
      );
    }, 50);

    return () => {
      clearTimeout(timer);
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <Navbar activeSection={activeSection} />
      <Home />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
// ...existing code...