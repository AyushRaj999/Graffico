import { useState, useEffect, useRef } from "react";

function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const h = () => setWidth(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return width;
}

/* ── Input field ── */
function InputField({ placeholder, type = "text", value, onChange, isMobile }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: "100%",
        background: "#1e1810",
        border: `1px solid ${focused ? "#d4a01788" : "#3a2e20"}`,
        borderRadius: 10,
        padding: isMobile ? "14px 16px" : "16px 20px",
        fontFamily: "'Crimson Text', Georgia, serif",
        fontSize: isMobile ? 15 : 16,
        color: "#e8dfc8",
        outline: "none",
        transition: "border-color 0.28s, box-shadow 0.28s",
        boxShadow: focused ? "0 0 0 3px rgba(212,160,23,0.1)" : "none",
        caretColor: "#d4a017",
      }}
      onMouseEnter={e => { if (!focused) e.target.style.borderColor = "#5a4e38"; }}
      onMouseLeave={e => { if (!focused) e.target.style.borderColor = "#3a2e20"; }}
    />
  );
}

/* ── Textarea ── */
function TextAreaField({ placeholder, value, onChange, isMobile }) {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      rows={5}
      style={{
        width: "100%",
        background: "#1e1810",
        border: `1px solid ${focused ? "#d4a01788" : "#3a2e20"}`,
        borderRadius: 10,
        padding: isMobile ? "14px 16px" : "16px 20px",
        fontFamily: "'Crimson Text', Georgia, serif",
        fontSize: isMobile ? 15 : 16,
        color: "#e8dfc8",
        outline: "none",
        resize: "none",
        transition: "border-color 0.28s, box-shadow 0.28s",
        boxShadow: focused ? "0 0 0 3px rgba(212,160,23,0.1)" : "none",
        caretColor: "#d4a017",
      }}
      onMouseEnter={e => { if (!focused) e.target.style.borderColor = "#5a4e38"; }}
      onMouseLeave={e => { if (!focused) e.target.style.borderColor = "#3a2e20"; }}
    />
  );
}

/* ── CTA Button with bottom-to-top fill animation ── */
function CTAButton({ label, onClick, isMobile }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        width: "100%",
        padding: isMobile ? "16px 24px" : "20px 32px",
        border: "1.5px solid #d4a017",
        borderRadius: 10,
        background: "transparent",
        cursor: "pointer",
        overflow: "hidden",
        transition: "box-shadow 0.35s",
        boxShadow: hovered ? "0 0 40px rgba(212,160,23,0.35), 0 0 80px rgba(212,160,23,0.15)" : "none",
      }}
    >
      {/* Bottom-to-top fill */}
      <span style={{
        position: "absolute",
        left: 0, right: 0, bottom: 0,
        height: hovered ? "100%" : "0%",
        background: "#d4a017",
        transition: "height 0.42s cubic-bezier(.4,0,.2,1)",
        zIndex: 0,
        borderRadius: 8,
      }} />
      {/* Label */}
      <span style={{
        position: "relative",
        zIndex: 1,
        fontFamily: "'Crimson Text', Georgia, serif",
        fontWeight: 600,
        fontSize: isMobile ? 13 : 14,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: hovered ? "#1a1208" : "#d4a017",
        transition: "color 0.3s",
      }}>
        {label}
      </span>
    </button>
  );
}

/* ── Social icon button ── */
function SocialBtn({ children }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 40, height: 40,
        border: `1.5px solid ${hovered ? "#d4a017" : "#4a3e28"}`,
        borderRadius: 8,
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer",
        transition: "all 0.28s",
        background: hovered ? "rgba(212,160,23,0.08)" : "transparent",
        color: hovered ? "#d4a017" : "#8a7f6a",
      }}
    >
      {children}
    </div>
  );
}

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export default function Contact() {
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [message, setMessage] = useState("Hi, I'd like to request a free consultation!");
  const [headRef, headVisible] = useReveal(0.1);
  const [formRef, formVisible] = useReveal(0.1);
  const width = useWindowWidth();
  const isMobile  = width < 600;
  const isTablet  = width >= 600 && width < 960;

  const handleSubmit = () => {
    if (!name || !email) return;
    alert(`Thank you, ${name}! We'll be in touch shortly.`);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html, body { background:#13100a; -webkit-text-size-adjust:100%; }
        ::placeholder { color:#5a5040; font-family:'Crimson Text',Georgia,serif; }
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#13100a}
        ::-webkit-scrollbar-thumb{background:#d4a01755;border-radius:3px}
      `}</style>

      <section style={{
        background: "radial-gradient(ellipse at 50% 60%, #1e1608 0%, #13100a 55%, #0e0c08 100%)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "64px 20px 72px" : isTablet ? "80px 6vw 88px" : "88px 8vw 96px",
        position: "relative",
        overflow: "hidden",
      }}>

        {/* Subtle gold radial glow behind form */}
        <div style={{
          position: "absolute",
          width: 600, height: 400,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(212,160,23,0.07) 0%, transparent 70%)",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }} />

        {/* ── Heading ── */}
        <div
          ref={headRef}
          style={{
            textAlign: "center",
            maxWidth: 800,
            marginBottom: isMobile ? 36 : 48,
            transition: "all 0.9s cubic-bezier(.4,0,.2,1)",
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? "translateY(0)" : "translateY(36px)",
          }}
        >
          <h2 style={{
            fontFamily: "'Shrikhand', cursive",
            fontWeight: 200,
            fontStyle: "italic",
            fontSize: isMobile ? "clamp(28px,8vw,40px)" : isTablet ? "clamp(36px,6vw,54px)" : "clamp(44px,5vw,48px)",
            lineHeight: 1.15,
            marginBottom: isMobile ? 16 : 22,
          }}>
            <span style={{ color: "#e8dfc8" }}>Ready to reclaim </span>
            <span style={{ color: "#d4a017" }}>time</span>
            <br />
            <span style={{ color: "#e8dfc8" }}>and scale your </span>
            <span style={{ color: "#d4a017" }}>business</span>
            <span style={{ color: "#e8dfc8" }}>?</span>
          </h2>

          <p style={{
            fontFamily: "'Crimson Text', Georgia, serif",
            fontSize: isMobile ? 15 : 17,
            color: "#8a8070",
            lineHeight: 1.75,
          }}>
            Discover how to <em style={{ color: "#c8bfaa" }}>modernize</em> your{" "}
            <strong style={{ color: "#c8bfaa" }}>digital presence</strong> and{" "}
            <strong style={{ color: "#c8bfaa" }}>automate</strong> key{" "}
            <strong style={{ color: "#c8bfaa" }}>processes</strong> to free up{" "}
            <em style={{ color: "#c8bfaa" }}>time</em> and{" "}
            <strong style={{ color: "#c8bfaa" }}>resources</strong>.
          </p>
        </div>

        {/* ── Form ── */}
        <div
          ref={formRef}
          style={{
            width: "100%",
            maxWidth: 660,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            transition: "all 0.9s cubic-bezier(.4,0,.2,1) 0.15s",
            opacity: formVisible ? 1 : 0,
            transform: formVisible ? "translateY(0)" : "translateY(28px)",
          }}
        >
          {/* Name + Email row */}
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: 14,
          }}>
            <InputField
              placeholder="Name"
              value={name}
              onChange={e => setName(e.target.value)}
              isMobile={isMobile}
            />
            <InputField
              placeholder="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              isMobile={isMobile}
            />
          </div>

          {/* Textarea */}
          <TextAreaField
            placeholder="Hi, I'd like to request a free consultation!"
            value={message}
            onChange={e => setMessage(e.target.value)}
            isMobile={isMobile}
          />

          {/* CTA Button */}
          <CTAButton
            label="Request a Free Consultation"
            onClick={handleSubmit}
            isMobile={isMobile}
          />

          {/* Social icons */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            marginTop: 8,
          }}>
            <SocialBtn><LinkedInIcon /></SocialBtn>
            <SocialBtn><InstagramIcon /></SocialBtn>
          </div>
        </div>

      </section>
    </>
  );
}