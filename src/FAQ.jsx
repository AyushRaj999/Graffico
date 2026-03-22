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
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

const faqs = [
  {
    id: "01",
    question: "How long until my project goes live?",
    answer:
      "We understand that speed is a competitive advantage. For a standard website or automation, our average delivery time is 4 weeks. For complex custom systems, we establish a clear roadmap from day one: you'll see progress through iterative steps, ensuring transparency without the wait.",
  },
  {
    id: "02",
    question: "I'm not a tech expert, will I be able to manage the site?",
    answer:
      "Absolutely. We build every project with usability in mind, providing intuitive CMS solutions and full training so your team can manage content confidently — no technical background required.",
  },
  {
    id: "03",
    question: "Are the costs fixed or will there be surprises?",
    answer:
      "We provide detailed, transparent proposals before any work begins. Our fixed-scope projects come with no hidden fees. If scope changes, we discuss it openly before proceeding.",
  },
  {
    id: "04",
    question: "Do you provide support after the project is delivered?",
    answer:
      "Yes. Every project includes a post-launch support period, and we offer ongoing maintenance plans to keep your digital presence secure, fast, and up to date.",
  },
  {
    id: "05",
    question: "My company is small—is automation really worth it?",
    answer:
      "Especially for small companies. Automation eliminates repetitive tasks, reduces human error, and frees your team to focus on growth. The ROI is often visible within the first month.",
  },
];

/* ── Animated answer panel using max-height trick ── */
function AnswerPanel({ open, text }) {
  const innerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (innerRef.current) {
      setHeight(open ? innerRef.current.scrollHeight : 0);
    }
  }, [open]);

  return (
    <div style={{
      maxHeight: height,
      overflow: "hidden",
      transition: "max-height 0.42s cubic-bezier(.4,0,.2,1)",
    }}>
      <div ref={innerRef} style={{
        fontFamily: "'Crimson Text', Georgia, serif",
        fontSize: 16,
        color: "#9a9080",
        lineHeight: 1.75,
        padding: "14px 24px 24px 42px",
      }}>
        {text}
      </div>
    </div>
  );
}

/* ── Full-width open card (question 01 style) ── */
function FaqCardWide({ faq, open, onToggle, delay }) {
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useReveal();
  const isActive = open;

  return (
    <div
      ref={ref}
      style={{
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
      }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={onToggle}
        style={{
          background: isActive ? "#241a14" : hovered ? "#1f1710" : "#1a1410",
          border: `1px solid ${isActive ? "#c0392b55" : hovered ? "#3a2e24" : "#2a2018"}`,
          borderRadius: 14,
          cursor: "pointer",
          transition: "all 0.32s cubic-bezier(.4,0,.2,1)",
          boxShadow: isActive ? "0 8px 40px rgba(192,57,43,0.12)" : "none",
          overflow: "hidden",
        }}
      >
        {/* Question row */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "20px 20px 20px 20px",
        }}>
          {/* Number */}
          <span style={{
            fontFamily: "'Crimson Text', Georgia, serif",
            fontSize: 13,
            color: "#c0392b",
            letterSpacing: "0.05em",
            minWidth: 22,
            fontWeight: 600,
          }}>{faq.id}</span>

          {/* Question text */}
          <span style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            fontSize: 18,
            color: "#e8dfc8",
            flex: 1,
            lineHeight: 1.3,
          }}>
            {faq.question}
          </span>

          {/* Toggle button */}
          <div style={{
            width: 34, height: 34,
            borderRadius: "50%",
            background: isActive ? "#c0392b" : "transparent",
            border: `1.5px solid ${isActive ? "#c0392b" : "#4a3e32"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.3s",
            color: isActive ? "#fff" : "#8a7f74",
            fontSize: 20,
            fontWeight: 300,
            lineHeight: 1,
          }}>
            {isActive ? "−" : "+"}
          </div>
        </div>

        {/* Answer */}
        <AnswerPanel open={isActive} text={faq.answer} />
      </div>
    </div>
  );
}

/* ── Half-width card (closed state) ── */
function FaqCardHalf({ faq, open, onToggle, delay, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useReveal();
  const isActive = open;

  return (
    <div
      ref={ref}
      style={{
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
      }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={onToggle}
        style={{
          background: isActive ? "#241a14" : hovered ? "#1f1710" : "#1a1410",
          border: `1px solid ${isActive ? "#c0392b55" : hovered ? "#3a2e24" : "#2a2018"}`,
          borderRadius: 14,
          cursor: "pointer",
          transition: "all 0.32s cubic-bezier(.4,0,.2,1)",
          boxShadow: isActive ? "0 8px 40px rgba(192,57,43,0.12)" : hovered ? "0 4px 24px rgba(0,0,0,0.35)" : "none",
          overflow: "hidden",
          transform: hovered && !isActive && !isMobile ? "translateY(-3px)" : "translateY(0)",
          height: "100%",
        }}
      >
        <div style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 12,
          padding: "22px 18px",
        }}>
          <span style={{
            fontFamily: "'Crimson Text', Georgia, serif",
            fontSize: 13,
            color: "#c0392b",
            letterSpacing: "0.05em",
            minWidth: 20,
            fontWeight: 600,
            paddingTop: 2,
          }}>{faq.id}</span>

          <span style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: isMobile ? 15 : 17,
            color: isActive ? "#e8dfc8" : hovered ? "#d8cfb8" : "#b8afa0",
            flex: 1,
            lineHeight: 1.4,
            transition: "color 0.3s",
          }}>
            {faq.question}
          </span>

          <div style={{
            width: 30, height: 30,
            borderRadius: "50%",
            background: isActive ? "#c0392b" : "transparent",
            border: `1.5px solid ${isActive ? "#c0392b" : hovered ? "#6a5e50" : "#3a3028"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.3s",
            color: isActive ? "#fff" : hovered ? "#b8afa0" : "#6a5e50",
            fontSize: 18,
            fontWeight: 300,
            lineHeight: 1,
            marginTop: 2,
          }}>
            {isActive ? "−" : "+"}
          </div>
        </div>

        <AnswerPanel open={isActive} text={faq.answer} />
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState("01");
  const [headRef, headVisible] = useReveal(0.1);
  const [badgeRef, badgeVisible] = useReveal(0.1);
  const width = useWindowWidth();
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 960;

  const toggle = (id) => setOpenId(prev => prev === id ? null : id);

  // Layout: first card always full-width; rest in 2-col grid
  const [first, ...rest] = faqs;

  // On mobile, all cards are full width
  const gridCols = isMobile ? "1fr" : "1fr 1fr";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html, body { background:#16100d; -webkit-text-size-adjust:100%; }
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#16100d}
        ::-webkit-scrollbar-thumb{background:#c0392b55;border-radius:3px}
      `}</style>

      <section style={{
        background: "#16100d",
        minHeight: "100vh",
        padding: isMobile ? "52px 18px 64px" : isTablet ? "68px 5vw 80px" : "80px 8vw 100px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}>

        {/* Badge */}
        <div
          ref={badgeRef}
          style={{
            transition: "all 0.8s cubic-bezier(.4,0,.2,1)",
            opacity: badgeVisible ? 1 : 0,
            transform: badgeVisible ? "translateY(0)" : "translateY(20px)",
            marginBottom: isMobile ? 20 : 28,
          }}
        >
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "1px solid #3a2e24",
            borderRadius: 999,
            padding: "8px 20px",
            background: "#1a1410",
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8a7f74" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span style={{
              fontFamily: "'Crimson Text', Georgia, serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: "#7a7068",
              textTransform: "uppercase",
              fontWeight: 600,
            }}>Questions? We Have Answers</span>
          </div>
        </div>

        {/* Heading */}
        <div
          ref={headRef}
          style={{
            textAlign: "center",
            marginBottom: isMobile ? 32 : 48,
            transition: "all 0.9s cubic-bezier(.4,0,.2,1) 0.1s",
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? "translateY(0)" : "translateY(32px)",
            maxWidth: 950,
            width: "100%",
          }}
        >
          <h2 style={{
            fontFamily: "'Shrikhand', cursive",
            fontWeight: 200,
            fontStyle: "italic",
            fontSize: isMobile ? "clamp(28px,8vw,38px)" : isTablet ? "clamp(36px,6vw,52px)" : "clamp(42px,5vw,60px)",
            lineHeight: 1.1,
          }}>
            <span style={{ color: "#e8dfc8" }}>Everything you </span>
            <span style={{ color: "#c0392b" }}>need to know</span>
            <span style={{ color: "#e8dfc8" }}>.</span>
          </h2>
        </div>

        {/* FAQ items */}
        <div style={{ width: "100%", maxWidth: 960, display: "flex", flexDirection: "column", gap: 12 }}>

          {/* First — always full width */}
          <FaqCardWide
            faq={first}
            open={openId === first.id}
            onToggle={() => toggle(first.id)}
            delay={0}
          />

          {/* Rest — 2 col grid (1 col on mobile) */}
          <div style={{
            display: "grid",
            gridTemplateColumns: gridCols,
            gap: 12,
            alignItems: "start",
          }}>
            {rest.map((faq, i) => (
              <FaqCardHalf
                key={faq.id}
                faq={faq}
                open={openId === faq.id}
                onToggle={() => toggle(faq.id)}
                delay={(i + 1) * 80}
                isMobile={isMobile}
              />
            ))}
          </div>
        </div>

      </section>
    </>
  );
}