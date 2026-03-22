
import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import usFlag   from "./assets/usFlag.svg";
import itFlag   from "./assets/itFlag.svg";
import logoicon from "./assets/graffico-logo2.svg";

const SECTION_MAP = {
  Home:     "hero",
  Services: "services",
  Projects: "projects",
  Team:     "team",
  Blog:     "blog",
  FAQ:      "faq",
  Contact:  "contact",
};

const Navbar = ({ scrollActiveLabel = null }) => {
  const [activeLang, setActiveLang] = useState("EN");
  const [menuOpen,   setMenuOpen]   = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome   = location.pathname === "/";

  const navLinks = [
    { name: "Home",     path: "/" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Team",     path: "/team" },
    { name: "Blog",     path: "/blog" },
    { name: "FAQ",      path: "/faq" },
    { name: "Contact",  path: "/contact" },
  ];

  const isLinkActive = (link) => {
    if (scrollActiveLabel !== null) return link.name === scrollActiveLabel;
    return location.pathname === link.path;
  };

  const handleNavClick = (e, link) => {
    const sectionId = SECTION_MAP[link.name];

    if (isHome && sectionId) {
      e.preventDefault();
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    } else if (!isHome && sectionId) {
      e.preventDefault();
      navigate("/", { state: { scrollTo: sectionId } });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }

        .navbar-wrapper {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          align-items: center;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 18px 20px;
        }

        .lang-group {
          display: flex;
          align-items: center;
          gap: 8px;
          justify-content: flex-start;
        }
        .lang-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(28,26,20,0.55);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 999px;
          padding: 7px 14px;
          font-size: 13px;
          font-weight: 500;
          color: rgba(224,217,204,0.55);
          letter-spacing: 0.03em;
          font-family: 'Inter', sans-serif;
          cursor: pointer;
          transition: color 0.2s;
        }
        .lang-pill:hover { color: #e0d9cc; }
        .lang-pill.active-lang {
          color: #e0d9cc;
          background: rgba(28,26,20,0.55);
          border-color: rgba(255,255,255,0.08);
        }

        .nav-bar {
          justify-self: center;
          background: rgba(28,28,28,0.55);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 999px;
          padding: 5px 6px 5px 6px;
          display: flex;
          align-items: center;
          gap: 0;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .logo {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px 14px 4px 6px;
          border-right: 1px solid rgba(255,255,255,0.1);
          margin-right: 6px;
          flex-shrink: 0;
          text-decoration: none;
        }
        .logo-icon {
          width: auto;
          height: 30px;
          max-width: 120px;
          object-fit: contain;
          display: block;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2px;
          flex: 1;
          padding: 0 4px;
        }
        .nav-btn {
          font-size: 14px;
          font-weight: 500;
          color: #9a9489;
          padding: 8px 16px;
          border-radius: 999px;
          transition: color 0.2s, background 0.2s;
          white-space: nowrap;
          border: none;
          background: transparent;
          font-family: 'Inter', sans-serif;
          letter-spacing: 0.01em;
          text-decoration: none;
          cursor: pointer;
        }
        .nav-btn:hover { color: #e0d9cc; }
        .nav-btn.active {
          background: #e0d9cc;
          color: #1a1a1a;
          font-weight: 600;
        }

        .hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          width: 40px; height: 40px;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          flex-shrink: 0;
          cursor: pointer;
        }
        .hamburger span {
          display: block;
          width: 18px; height: 1.5px;
          background: #e0d9cc;
          border-radius: 2px;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(6.5px)  rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

        .mobile-menu {
          display: none;
          position: fixed;
          top: 0; left: 0; right: 0;
          background: #111009;
          border-bottom: 1px solid #2a2a2a;
          z-index: 997;
          padding: 70px 24px 28px;
          transform: translateY(-100%);
          transition: transform 0.4s cubic-bezier(.16,1,.3,1);
        }
        .mobile-menu.open { transform: translateY(0); }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 24px;
        }
        .mobile-nav-btn {
          font-size: 15px;
          font-weight: 500;
          color: #9a9489;
          padding: 12px 16px;
          border-radius: 12px;
          text-decoration: none;
          font-family: 'Inter', sans-serif;
          transition: color 0.2s, background 0.2s;
          letter-spacing: 0.01em;
          border: none;
          background: transparent;
          text-align: left;
          cursor: pointer;
          width: 100%;
        }
        .mobile-nav-btn:hover { color: #e0d9cc; background: #1e1e1e; }
        .mobile-nav-btn.active { background: #e0d9cc; color: #1a1a1a; font-weight: 600; }

        .mobile-lang {
          display: flex;
          gap: 8px;
          border-top: 1px solid #2a2a2a;
          padding-top: 20px;
        }

        @media (max-width: 900px) {
          .navbar-wrapper { grid-template-columns: 1fr auto; padding: 16px 20px; }
          .nav-bar { display: none; }
          .hamburger { display: flex; }
          .mobile-menu { display: block; }
          .navbar-wrapper > div:last-child { display: none; }
        }
        @media (max-width: 480px) {
          .navbar-wrapper { padding: 14px 16px; }
          .lang-pill { padding: 5px 10px; font-size: 12px; }
        }
      `}</style>

      <div className="navbar-wrapper">

        {/* Language pills */}
        <div className="lang-group">
          {[
            { code: "EN", flag: usFlag, alt: "US Flag", },
            { code: "IT", flag: itFlag, alt: "IT Flag" },
          ].map(({ code, flag, alt }) => (
            <div
              key={code}
              className={`lang-pill${activeLang === code ? " active-lang" : ""}`}
              onClick={() => setActiveLang(code)}
            >
              <img src={flag} alt={alt} style={{ width:18, height:18, objectFit:"cover", borderRadius:3 }} />
              <span>{code}</span>
            </div>
          ))}
        </div>

        {/* Desktop nav */}
        <nav className="nav-bar">
          <NavLink to="/" className="logo" onClick={(e) => handleNavClick(e, { name: "Home", path: "/" })}>
            <img src={logoicon} alt="Graffico Logo" className="logo-icon" />
          </NavLink>

          <div className="nav-links">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={() => `nav-btn${isLinkActive(link) ? " active" : ""}`}
                onClick={(e) => handleNavClick(e, link)}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Hamburger */}
        <button
          className={`hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(p => !p)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>

        <div />
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 996,
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(2px)",
          }}
        />
      )}

      {/* Mobile drawer */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>

        <button
          onClick={() => setMenuOpen(false)}
          style={{
            position: "absolute",
            top: 20, right: 20,
            width: 36, height: 36,
            background: "transparent",
            border: "1px solid #2a2a2a",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#e0d9cc",
            fontSize: 18,
            lineHeight: 1,
            padding: 0,
          }}
          aria-label="Close menu"
        >
          ✕
        </button>

        <div className="mobile-nav-links">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={() => `mobile-nav-btn${isLinkActive(link) ? " active" : ""}`}
              onClick={(e) => handleNavClick(e, link)}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="mobile-lang">
          {[
            { code: "EN", flag: usFlag, alt: "US Flag" },
            { code: "IT", flag: itFlag, alt: "IT Flag" },
          ].map(({ code, flag, alt }) => (
            <div
              key={code}
              className={`lang-pill${activeLang === code ? " active-lang" : ""}`}
              onClick={() => setActiveLang(code)}
            >
              <img src={flag} alt={alt} style={{ width:18, height:18, objectFit:"cover", borderRadius:3 }} />
              <span>{code}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;