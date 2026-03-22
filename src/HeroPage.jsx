
// HeroPage.jsx
import { useEffect, useRef } from "react";
import graficcoImage from "./assets/graffico.svg";

/* ── Particles ── */
const COLORS = ["#c0392b", "#d4a017", "#e8dfd0", "#7a5c2e", "#3a2a10"];
const SHAPES = [
  "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
  "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
  "none",
];

function Particles({ containerRef }) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    for (let i = 0; i < 55; i++) {
      const p = document.createElement("div");
      const size  = Math.random() * 10 + 3;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      const dur   = Math.random() * 12 + 8;
      const delay = Math.random() * 15;
      const left  = Math.random() * 120 - 10;
      p.style.cssText = `
        position:absolute;width:${size}px;height:${size}px;
        background:${color};left:${left}%;top:-30px;
        clip-path:${shape === "none" ? "none" : shape};
        border-radius:${shape === "none" ? "50%" : "0"};
        animation:grff-fall ${dur}s linear -${delay}s infinite;
        opacity:0;pointer-events:none;
      `;
      container.appendChild(p);
    }
    return () => { container.innerHTML = ""; };
  }, [containerRef]);
  return null;
}

const lerp = (a, b, t) => a + (b - a) * t;

export default function HeroPage() {
  const heroRef      = useRef(null);
  const cursorRef    = useRef(null);
  const ringRef      = useRef(null);
  const bgRef        = useRef(null);
  const particlesRef = useRef(null);
  const imgWrapRef   = useRef(null);
  const contentRef   = useRef(null);
  const statsRef     = useRef(null);
  const ctaRef       = useRef(null);
  const sideBarRef   = useRef(null);

  /* ── Cursor visibility based on scroll ── */
  useEffect(() => {
    const handleScroll = () => {
      const hero = heroRef.current;
      const cur  = cursorRef.current;
      const ring = ringRef.current;
      if (!hero || !cur || !ring) return;

      const heroBottom = hero.getBoundingClientRect().bottom;

      if (heroBottom > 0) {
        // Hero still visible — show custom cursor, hide system cursor
        document.body.style.cursor = "none";
        cur.style.opacity  = "1";
        ring.style.opacity = "1";
      } else {
        // Hero scrolled out — restore system cursor, hide custom cursor
        document.body.style.cursor = "auto";
        cur.style.opacity  = "0";
        ring.style.opacity = "0";
      }
    };

    // Also check on mouse entering/leaving hero
    const heroEl = heroRef.current;
    const onEnterHero = () => {
      document.body.style.cursor = "none";
      if (cursorRef.current)  cursorRef.current.style.opacity  = "1";
      if (ringRef.current)    ringRef.current.style.opacity    = "1";
    };
    const onLeaveHero = () => {
      document.body.style.cursor = "auto";
      if (cursorRef.current)  cursorRef.current.style.opacity  = "0";
      if (ringRef.current)    ringRef.current.style.opacity    = "0";
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    heroEl?.addEventListener("mouseenter", onEnterHero);
    heroEl?.addEventListener("mouseleave", onLeaveHero);
    handleScroll(); // run once on mount

    return () => {
      window.removeEventListener("scroll", handleScroll);
      heroEl?.removeEventListener("mouseenter", onEnterHero);
      heroEl?.removeEventListener("mouseleave", onLeaveHero);
      // Always restore cursor on unmount
      document.body.style.cursor = "auto";
    };
  }, []);

  /* ── Parallax + cursor movement ── */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let mx = hero.offsetWidth / 2;
    let my = hero.offsetHeight / 2;

    const state = {
      curX: mx, curY: my,
      rngX: mx, rngY: my,
      layers: [
        { el: () => bgRef.current,        sx: -0.06,  sy: -0.04,  tx: 0, ty: 0, ease: 0.05 },
        { el: () => particlesRef.current, sx: -0.04,  sy: -0.025, tx: 0, ty: 0, ease: 0.06 },
        { el: () => imgWrapRef.current,   sx:  0.10,  sy:  0.065, tx: 0, ty: 0, ease: 0.08 },
        { el: () => contentRef.current,   sx:  0.035, sy:  0.022, tx: 0, ty: 0, ease: 0.07 },
        { el: () => statsRef.current,     sx: -0.025, sy: -0.015, tx: 0, ty: 0, ease: 0.07 },
        { el: () => ctaRef.current,       sx:  0.02,  sy:  0.012, tx: 0, ty: 0, ease: 0.07 },
        { el: () => sideBarRef.current,   sx:  0,     sy: -0.05,  tx: 0, ty: 0, ease: 0.06 },
      ],
    };

    const onMove  = (e) => {
      const r = hero.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onLeave = () => {
      mx = hero.offsetWidth / 2;
      my = hero.offsetHeight / 2;
    };

    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);

    let raf;
    const tick = () => {
      const hw = hero.offsetWidth / 2;
      const hh = hero.offsetHeight / 2;
      const dx = mx - hw;
      const dy = my - hh;

      // Cursor dot — fast follow
      state.curX = lerp(state.curX, mx, 0.22);
      state.curY = lerp(state.curY, my, 0.22);
      if (cursorRef.current) {
        cursorRef.current.style.left = state.curX + "px";
        cursorRef.current.style.top  = state.curY + "px";
      }

      // Ring — laggy trail
      state.rngX = lerp(state.rngX, mx, 0.08);
      state.rngY = lerp(state.rngY, my, 0.08);
      if (ringRef.current) {
        ringRef.current.style.left = state.rngX + "px";
        ringRef.current.style.top  = state.rngY + "px";
      }

      // Parallax layers
      for (const L of state.layers) {
        const el = L.el();
        if (!el) continue;
        L.tx = lerp(L.tx, dx * L.sx, L.ease);
        L.ty = lerp(L.ty, dy * L.sy, L.ease);
        el.style.transform = `translate(${L.tx}px,${L.ty}px)`;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onEnter = () => { if (cursorRef.current) { cursorRef.current.style.width = cursorRef.current.style.height = "24px"; } };
  const onLeaveEl = () => { if (cursorRef.current) { cursorRef.current.style.width = cursorRef.current.style.height = "10px"; } };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700;1,900&family=Barlow:wght@300;400&display=swap');

        :root{--cream:#e8dfd0;--dark:#111009;--red:#c0392b;--gold:#d4a017;--muted:rgba(232,223,208,0.55);}

        @keyframes grff-fall{
          0%  {transform:translateY(-20px) rotate(0deg);opacity:0}
          10% {opacity:.7}90%{opacity:.5}
          100%{transform:translateY(110vh) rotate(720deg);opacity:0}
        }
        @keyframes grff-wheel{0%{opacity:1;top:6px}100%{opacity:0;top:22px}}
        @keyframes grff-fade-up{
          from{opacity:0;transform:translateY(28px)}
          to  {opacity:1;transform:translateY(0)}
        }
        @keyframes grff-side-in{
          from{transform:scaleY(0);transform-origin:top center}
          to  {transform:scaleY(1);transform-origin:top center}
        }
        @keyframes grff-img-in{
          from{opacity:0;transform:translateY(-20px) scale(.97)}
          to  {opacity:1;transform:translateY(0) scale(1)}
        }

        .grff-img-anim{animation:grff-img-in  1.1s cubic-bezier(.16,1,.3,1) .15s both;}
        .grff-u1      {animation:grff-fade-up .85s cubic-bezier(.16,1,.3,1) .85s  both;}
        .grff-u2      {animation:grff-fade-up .85s cubic-bezier(.16,1,.3,1) 1.0s  both;}
        .grff-u3      {animation:grff-fade-up .85s cubic-bezier(.16,1,.3,1) 1.15s both;}
        .grff-s1      {animation:grff-fade-up .7s  cubic-bezier(.16,1,.3,1) 1.1s  both;}
        .grff-s2      {animation:grff-fade-up .7s  cubic-bezier(.16,1,.3,1) 1.22s both;}
        .grff-sc      {animation:grff-fade-up .8s  cubic-bezier(.16,1,.3,1) 1.3s  both;}
        .grff-sb      {animation:grff-side-in .85s cubic-bezier(.16,1,.3,1) .9s   both;}

        @media(max-width:768px){
          .grff-sub  {font-size:clamp(22px,6vw,38px)!important;}
          .grff-pad  {padding:0 6vw 12vh!important;}
          .grff-stats{right:5vw!important;gap:24px!important;bottom:12vh!important;}
          .grff-snum {font-size:22px!important;}
        }
        @media(max-width:480px){
          .grff-stats{flex-direction:column;gap:8px!important;bottom:10vh!important;}
          .grff-tag  {display:none;}
          .grff-cta  {bottom:2vh!important;}
        }
      `}</style>

      {/*
        ✅ CURSOR FIX:
        - position: "fixed" rakha hai taaki viewport mein sahi position pe rahe
        - opacity: 0 by default — sirf hero section pe visible hoga
        - transition: smooth fade in/out
        - body cursor hero enter/scroll par toggle hota hai (upar useEffect mein)
      */}
      <div ref={cursorRef} style={{
        position:     "fixed",
        zIndex:       9999,
        width:        10,
        height:       10,
        background:   "var(--cream)",
        borderRadius: "50%",
        pointerEvents:"none",
        transform:    "translate(-50%,-50%)",
        mixBlendMode: "difference",
        transition:   "width .15s, height .15s, opacity .25s ease",
        willChange:   "left,top",
        opacity:      0,          /* ✅ hidden by default */
      }}/>
      <div ref={ringRef} style={{
        position:     "fixed",
        zIndex:       9998,
        width:        36,
        height:       36,
        border:       "1px solid rgba(232,223,208,.38)",
        borderRadius: "50%",
        pointerEvents:"none",
        transform:    "translate(-50%,-50%)",
        willChange:   "left,top",
        transition:   "opacity .25s ease",
        opacity:      0,          /* ✅ hidden by default */
      }}/>

      {/* ── Hero Scene ── */}
      <div ref={heroRef} style={{
        position:   "relative",
        width:      "99.5vw",
        height:     "100vh",
        overflow:   "hidden",
        background: "var(--dark)",
        cursor:     "none",       /* ✅ cursor:none sirf hero div pe */
      }}>

        {/* Background layer */}
        <div ref={bgRef} style={{
          position:"absolute",inset:-80,
          background:"radial-gradient(ellipse 70% 60% at 60% 40%,#2a1f0e 0%,#0e0c08 55%,#060504 100%)",
          willChange:"transform",
        }}>
          <div style={{
            position:"absolute",inset:0,opacity:.35,pointerEvents:"none",
            backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
            backgroundSize:"200px 200px",
          }}/>
        </div>

        {/* Particles */}
        <div ref={particlesRef} style={{
          position:"absolute",inset:0,
          pointerEvents:"none",willChange:"transform",
        }}>
          <Particles containerRef={particlesRef}/>
        </div>

        {/* Red sidebar */}
        <div ref={sideBarRef} className="grff-sb" style={{
          position:"absolute",top:"20%",right:0,
          width:5,height:80,background:"var(--red)",
          borderRadius:"3px 0 0 3px",willChange:"transform",
        }}/>

        {/* GRAFFICO IMAGE */}
        <div
          ref={imgWrapRef}
          style={{
            position:      "absolute",
            inset:         0,
            display:       "flex",
            alignItems:    "center",
            justifyContent:"center",
            pointerEvents: "none",
            willChange:    "transform",
          }}
        >
          <img
            src={graficcoImage}
            alt="Graficco"
            className="grff-img-anim"
            draggable={false}
            onMouseEnter={onEnter}
            onMouseLeave={onLeaveEl}
            style={{
              width:        "100vw",
              height:       "auto",
              display:      "block",
              userSelect:   "none",
              pointerEvents:"auto",
              marginTop:    "-16vh",
            }}
          />
        </div>

        {/* Content bottom-left */}
        <div ref={contentRef} className="grff-pad" style={{
          position:"absolute",bottom:0,left:0,right:0,
          padding:"0 5vw 5vh",willChange:"transform",
        }}>
          <p className="grff-u1" onMouseEnter={onEnter} onMouseLeave={onLeaveEl} style={{
            fontFamily:"'Barlow',sans-serif",fontSize:13,fontWeight:600,
            letterSpacing:".25em",color:"var(--red)",
            textTransform:"uppercase",marginBottom:16,
          }}>Web Studio</p>

          <h2 className="grff-sub grff-u2" onMouseEnter={onEnter} onMouseLeave={onLeaveEl} style={{
            fontFamily:"'Shrikhand', cursive",
            fontStyle:"italic",fontWeight:400,
            fontSize:"clamp(32px,4.5vw,68px)",
            color:"var(--cream)",lineHeight:1.1,
            maxWidth:520,marginBottom:20,
          }}>We craft digital<br/>experiences</h2>

          <p className="grff-tag grff-u3" style={{
            fontFamily:"'Barlow',sans-serif",fontSize:14,fontWeight:300,
            color:"var(--muted)",maxWidth:380,lineHeight:1.6,
            borderTop:"1px solid rgba(232,223,208,.15)",paddingTop:16,
          }}>We engineer the success of your vision through technology and innovation.</p>
        </div>

        {/* Scroll CTA */}
        <div ref={ctaRef} className="grff-sc grff-cta" style={{
          position:"absolute",bottom:"5vh",left:"50%",
          transform:"translateX(-50%)",
          display:"flex",flexDirection:"column",
          alignItems:"center",gap:12,
          willChange:"transform",
        }}>
          <p style={{
            fontFamily:"'Barlow',sans-serif",fontSize:9,
            letterSpacing:".3em",color:"var(--muted)",textTransform:"uppercase",
          }}>Scroll to discover</p>
          <div style={{
            width:22,height:36,
            border:"1.5px solid rgba(232,223,208,.45)",
            borderRadius:12,position:"relative",overflow:"hidden",
          }}>
            <div style={{
              width:3,height:7,background:"var(--cream)",
              borderRadius:2,position:"absolute",
              top:6,left:"50%",transform:"translateX(-50%)",
              animation:"grff-wheel 1.8s ease-in-out infinite",
            }}/>
          </div>
        </div>

        {/* Stats bottom-right */}
        <div ref={statsRef} className="grff-stats" style={{
          position:"absolute",bottom:"5vh",right:"5vw",
          display:"flex",gap:40,alignItems:"flex-end",
          willChange:"transform",
        }}>
          {[{num:"15+",label:"Industries"},{num:"5+",label:"Years"}].map((s,i)=>(
            <div key={s.label} className={i===0?"grff-s1":"grff-s2"} style={{textAlign:"center"}}>
              <div
                className="grff-snum"
                onMouseEnter={onEnter}
                onMouseLeave={onLeaveEl}
                style={{
                  fontFamily:"'Shrikhand', cursive",
                  fontStyle:"italic",fontSize:30,
                  color:"var(--red)",fontWeight:200,lineHeight:1,
                }}
              >{s.num}</div>
              <div style={{
                fontFamily:"'Barlow',sans-serif",fontSize:11,
                letterSpacing:".2em",color:"var(--muted)",
                textTransform:"uppercase",marginTop:4,
              }}>{s.label}</div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}