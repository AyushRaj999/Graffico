

import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Blog     from "./Blog";
import Contact  from "./Contact";
import FAQ      from "./FAQ";
import Home     from "./Home";
import Navbar   from "./Navbar";
import Project  from "./Project";
import Services from "./Services";
import Team     from "./Team";

/* ─────────────────────────────────────────────────────
   Section map — id must match the `id` attr in Home.jsx
   label must match the nav link name in Navbar.jsx
───────────────────────────────────────────────────── */
const HOME_SECTIONS = [
  { id: "hero",     label: "Home"     },
  { id: "section1", label: "Home"     },
  { id: "section2", label: "Home"     },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "team",     label: "Team"     },
  { id: "blog",     label: "Blog"     },
  { id: "faq",      label: "FAQ"      },
  { id: "contact",  label: "Contact"  },
];

function App() {
  const location = useLocation();
  const isHome   = location.pathname === "/";
  const [activeLabel, setActiveLabel] = useState("Home");

  /* Scroll listener — only active on "/" */
  useEffect(() => {
    if (!isHome) { setActiveLabel("Home"); return; }

    const onScroll = () => {
      // Use 40% from top as trigger point
      const trigger = window.scrollY + window.innerHeight * 0.4;
      let current = "Home";

      for (const sec of HOME_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= trigger) {
          current = sec.label;
        }
      }
      setActiveLabel(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <>
      {/* Fixed transparent navbar */}
      <div style={{
        position:       "fixed",
        top:            0, left: 0, right: 0,
        zIndex:         1000,
        background:     "transparent",
        backdropFilter: "none",
      }}>
        <Navbar
          scrollActiveLabel={isHome ? activeLabel : null}
        />
      </div>

      <Routes>
        <Route path="/"         element={<Home />}     />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Project />}  />
        <Route path="/team"     element={<Team />}     />
        <Route path="/blog"     element={<Blog />}     />
        <Route path="/faq"      element={<FAQ />}      />
        <Route path="/contact"  element={<Contact />}  />
      </Routes>
    </>
  );
}

export default App;