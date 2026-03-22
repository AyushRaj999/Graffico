import { useState, useEffect, useRef } from "react";
import image1 from "./assets/image1.webp"
import image2 from "./assets/image2.webp"
import image3 from "./assets/image3.webp"
function useReveal(threshold = 0.12) {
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

const CalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#e8dfc8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const ArrowIcon = ({ hovered }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke={hovered ? "#c0392b" : "#8a7f74"} strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round"
    style={{ transition: "all 0.3s", transform: hovered ? "translateX(4px)" : "translateX(0)" }}>
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const PlusDecor = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ opacity: 0.35 }}>
    <line x1="24" y1="4" x2="24" y2="44" stroke="#c0392b" strokeWidth="2"/>
    <line x1="4" y1="24" x2="44" y2="24" stroke="#c0392b" strokeWidth="2"/>
    <line x1="20" y1="4" x2="20" y2="44" stroke="#c0392b" strokeWidth="1" opacity="0.4"/>
    <line x1="28" y1="4" x2="28" y2="44" stroke="#c0392b" strokeWidth="1" opacity="0.4"/>
  </svg>
);

const imgStyles = [
  "linear-gradient(135deg, #0a0a1a 0%, #1a1035 40%, #0d1a2e 70%, #15103a 100%)",
  "linear-gradient(135deg, #0d1520 0%, #1a2535 35%, #0d1525 65%, #1a2030 100%)",
  "linear-gradient(135deg, #0d1020 0%, #1a1530 40%, #0d1525 70%, #12152a 100%)",
];

const NetworkSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 400 220" style={{ position: "absolute", inset: 0 }}>

    {[[80,60],[200,40],[320,80],[60,140],[180,120],[300,160],[140,180],[260,100],[360,50],[100,100]].map(([x,y],i)=>
      <circle key={i} cx={x} cy={y} r="3" fill="#7b68ee" opacity="0.7"/>
    )}
    {[[80,60,200,40],[200,40,320,80],[80,60,60,140],[200,40,180,120],[320,80,300,160],[60,140,180,120],[180,120,300,160],[180,120,140,180],[300,160,260,100],[260,100,360,50],[80,60,180,120],[200,40,260,100]].map(([x1,y1,x2,y2],i)=>
      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#7b68ee" strokeWidth="1" opacity="0.35"/>
    )}
  </svg>
);

const HologramSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 400 220" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id="glow2" cx="50%" cy="40%" r="50%">
        <stop offset="0%" stopColor="#4a9eff" stopOpacity="0.4"/>
        <stop offset="100%" stopColor="#000" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="220" fill="url(#glow2)"/>
    <ellipse cx="200" cy="160" rx="80" ry="15" fill="none" stroke="#4a9eff" strokeWidth="1" opacity="0.5"/>
    <line x1="170" y1="160" x2="200" y2="60" stroke="#4a9eff" strokeWidth="1" opacity="0.4"/>
    <line x1="230" y1="160" x2="200" y2="60" stroke="#4a9eff" strokeWidth="1" opacity="0.4"/>
    <circle cx="200" cy="58" r="12" fill="none" stroke="#4a9eff" strokeWidth="1.5" opacity="0.7"/>
    <circle cx="200" cy="58" r="5" fill="#4a9eff" opacity="0.6"/>
    {[80,120,160,200,240,280,320].map((x,i)=>(
      <rect key={i} x={x} y="30" width="6" height={20+(i*8)} fill="#4a9eff" opacity="0.15" rx="2"/>
    ))}
  </svg>
);

const CodeSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 400 220" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id="blueglow2" cx="60%" cy="50%" r="60%">
        <stop offset="0%" stopColor="#1a3a6e" stopOpacity="0.8"/>
        <stop offset="100%" stopColor="#000" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="220" fill="url(#blueglow2)"/>
    {[20,35,50,65,80,95,110,125,140].map((y,i)=>(
      <rect key={i} x={20+i%3*15} y={y} width={60+i*8} height="6" rx="2" fill="#4a9eff" opacity={0.1+i*0.05}/>
    ))}
    {[20,35,50,65,80,95,110,125,140].map((y,i)=>(
      <rect key={i} x={220+i%2*20} y={y+10} width={50+i*6} height="5" rx="2" fill="#c0392b" opacity={0.08+i*0.04}/>
    ))}
  </svg>
);

const articles = [
  {
    date: "March 11, 2026",
    readTime: "4 min",
    title: "La fine della vendita tradizionale: perché Meta sta costruendo una...",
    excerpt: "Meta ha acquisito Moltbook, una rete sociale popolata da robot digitali. Non è un esperimento...",
    bg: imgStyles[0],
    svgEl:image1,
    titleColor: "#e8dfc8",
  },
  {
    date: "February 24, 2026",
    readTime: "3 min",
    title: "Il Capo in un chip: perché gli ingegneri di Uber hanno creato...",
    excerpt: 'Gli ingegneri di Uber hanno creato un "clone digitale" del loro capo per allenarsi alle riunioni. Un aneddoto...',
    bg: imgStyles[1],
    svgEl: image2,
    titleColor: "#e8dfc8",
  },
  {
    date: "February 10, 2026",
    readTime: "4 min",
    title: "La trappola dell'efficienza: perché l'AI sta portando i tuoi migliori...",
    excerpt: "Ci hanno venduto l'AI come la cura allo stress, ma i primi dati dicono il contrario. Le aziende rischiano di...",
    bg: imgStyles[2],
    svgEl: image3,
    titleColor: "#e8dfc8",
    
  },
];

function ArticleCard({ article, delay, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#1a1410",
        border: `1px solid ${hovered ? "#c0392b66" : "#2a2018"}`,
        borderRadius: 14,
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.38s cubic-bezier(.4,0,.2,1)",
        transform: visible
          ? (hovered && !isMobile) ? "translateY(-8px) scale(1.02)" : "translateY(0) scale(1)"
          : "translateY(40px)",
        opacity: visible ? 1 : 0,
        transitionDelay: visible ? `${delay}ms` : "0ms",
        boxShadow: hovered
          ? "0 20px 60px rgba(192,57,43,0.22), 0 4px 20px rgba(0,0,0,0.5)"
          : "0 4px 20px rgba(0,0,0,0.3)",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        
      }}
    >
      {/* Image */}
   {/* Image container */}
<div style={{
  position: "relative",
  height: isMobile ? 170 : 200,
  background: article.bg,
  overflow: "hidden",
  flexShrink: 0,
}}>
  <img 
    src={article.svgEl} 
    alt=""
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",      // ← yeh fill karta hai, crop karta hai edges
      objectPosition: "center",
      display: "block",
    }}
  />
  <div style={{
    position: "absolute", inset: 0,
    background: "rgba(192,57,43,0.08)",
    opacity: hovered ? 1 : 0,
    transition: "opacity 0.35s",
  }} />
</div>

      {/* Body */}
      <div style={{ padding: "16px 18px 20px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <CalIcon />
          <span style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 13, color: "#7a7068" }}>
            {article.date}
          </span>
        </div>

        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontWeight: 700,
          fontSize: isMobile ? 15 : 17,
          lineHeight: 1.45,
          color: hovered && article.titleColor === "#e8dfc8" ? "#ffffff" : article.titleColor,
          transition: "color 0.3s",
        }}>
          {article.title}
        </div>

        <div style={{
          fontFamily: "'Crimson Text', Georgia, serif",
          fontSize: isMobile ? 13 : 15,
          color: "#7a7068",
          lineHeight: 1.65,
          flex: 1,
        }}>
          {article.excerpt}
        </div>

        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingTop: 10,
          borderTop: "1px solid #2a2018",
          marginTop: "auto",
        }}>
          <span style={{
            fontFamily: "'Crimson Text', Georgia, serif",
            fontSize: 12, fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: hovered ? "#c0392b" : "#6a6058",
            transition: "color 0.3s",
          }}>READ</span>
          <ArrowIcon hovered={hovered} />
        </div>
      </div>
    </div>
  );
}

export default function Blog() {
  const [headRef, headVisible] = useReveal(0.1);
  const width = useWindowWidth();

  // Breakpoints
  const isMobile  = width < 600;          // < 600px  → 1 col
  const isTablet  = width >= 600 && width < 960; // 600–959 → 2 col
  const isDesktop = width >= 960;          // 960+     → 3 col

  const gridCols      = isDesktop ? "repeat(3,1fr)" : isTablet ? "repeat(2,1fr)" : "1fr";
  const sectionPad    = isMobile ? "52px 18px" : isTablet ? "68px 5vw" : "90px 6vw";
  const headFontSize  = isMobile ? "26px" : isTablet ? "36px" : "clamp(32px,4.5vw,62px)";
  const subFontSize   = isMobile ? "14px" : "clamp(15px,1.2vw,18px)";
  const maxWHead      = isMobile ? "100%" : "780px";
  const headMB        = isMobile ? 32 : isTablet ? 44 : 52;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html, body { background:#13100d; -webkit-text-size-adjust:100%; }
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#13100d}
        ::-webkit-scrollbar-thumb{background:#c0392b55;border-radius:3px}
      `}</style>

      <section style={{
        background: "#13100d",
        padding: sectionPad,
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
      }}>

        {/* Decorative plus — tablet & desktop only */}
        {!isMobile && (
          <div style={{ position:"absolute", right:"3vw", top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }}>
            <PlusDecor />
          </div>
        )}

        {/* ── Header ── */}
        <div
          ref={headRef}
          style={{
            textAlign: "center",
            maxWidth: maxWHead,
            margin: `0 auto ${headMB}px`,
            transition: "all 1s cubic-bezier(.4,0,.2,1)",
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? "translateY(0)" : "translateY(36px)",
          }}
        >
          <h2 style={{
            fontFamily: "'Shrikhand', cursive",
            fontWeight: 200,
            fontStyle: "italic",
            fontSize: sectionPad ? "clamp(28px,4vw,42px)" : "clamp(32px,4.5vw,62px)",
            lineHeight: 1.2,
            marginBottom: isMobile ? 12 : 18,
          }}>
            <span style={{ color: "#e8dfc8" }}>Insights that </span>
            <span style={{
              color: "#c0392b",
              textDecoration: "underline dotted",
              textUnderlineOffset: isMobile ? 4 : 8,
              textDecorationColor: "#c0392b99",
            }}>drive growth</span>
            <span style={{ color: "#e8dfc8" }}>.</span>
          </h2>

          <p style={{
            fontFamily: "'Crimson Text', Georgia, serif",
            fontSize: 20,
            color: "#8a7f74",
            lineHeight: 1.75,
          }}>
            Exploring{" "}
            <em style={{ color: "#d4a017" }}>emerging tech</em>
            {", scaling strategies, and "}
            <strong style={{ color:"#e8dfc8", textDecoration:"underline", textUnderlineOffset:4 }}>real-world case studies</strong>
            {". Every article is crafted to deliver "}
            <strong style={{ color:"#c0392b" }}>tangible value</strong>
            {" to your business."}
          </p>

          <div style={{ marginTop: isMobile ? 14 : 22 }}>
            <a href="#" style={{
              fontFamily: "'Crimson Text', Georgia, serif",
              fontSize: isMobile ? 14 : 16,
              fontWeight: 600,
              color: "#c0392b",
              textDecoration: "underline",
              textUnderlineOffset: 5,
              textDecorationColor: "#c0392b88",
              letterSpacing: "0.02em",
              transition: "opacity 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.72"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              View all articles →
            </a>
          </div>
        </div>

        {/* ── Cards grid ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: gridCols,
          gap: isMobile ? 14 : 18,
          maxWidth: 1200,
          margin: "0 auto",
        }}>
          {articles.map((article, i) => (
            <ArticleCard
              key={i}
              article={article}
              delay={isMobile ? 0 : i * 130}
              isMobile={isMobile}
            />
          ))}
        </div>

      </section>
    </>
  );
}