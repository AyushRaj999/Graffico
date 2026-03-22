import { useState, useEffect, useRef } from "react";

/* ══ useReveal hook ══ */
function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, vis];
}

/* ══ useWindowWidth ══ */
function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}

/* ══════════════════════════════════════
   ICONS
══════════════════════════════════════ */
const IconLayout = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
    <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/>
    <line x1="9" y1="21" x2="9" y2="9"/>
  </svg>
);
const IconCart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);
const IconBrain = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
  </svg>
);
const IconMonitor = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
    <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);
const IconBarChart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
  </svg>
);

/* ══════════════════════════════════════
   SERVICE CARD DATA
══════════════════════════════════════ */
const SERVICES = [
  {
    id: 1,
    icon: <IconLayout />,
    iconColor: "#c0392b",
    title: "Design that Converts",
    desc: "Intuitive interfaces that transform visitors into loyal customers",
    tags: ["Prototyping", "User Research", "Design System"],
    preview: <DesignPreview />,
    accent: "#c0392b",
    wide: true,
  },
  {
    id: 2,
    icon: <IconCart />,
    iconColor: "#d4a017",
    title: "Sell Online",
    desc: "Complete shops, secure payments, order management",
    preview: <SellPreview />,
    accent: "#d4a017",
    wide: false,
  },
  {
    id: 3,
    icon: <IconBrain />,
    iconColor: "#9b59b6",
    title: "AI & Automation",
    desc: "Artificial intelligence and automated workflows",
    tags: ["Machine Learning", "Automations"],
    preview: <AIPreview />,
    accent: "#9b59b6",
    wide: false,
  },
  {
    id: 4,
    icon: <IconMonitor />,
    iconColor: "#c0392b",
    title: "Websites",
    desc: "Responsive, high-performance, mobile-first",
    preview: <WebPreview />,
    accent: "#c0392b",
    wide: false,
  },
  {
    id: 5,
    icon: <IconBarChart />,
    iconColor: "#22c55e",
    title: "Custom Software",
    desc: "CRM, analytics dashboards, end-to-end business management",
    tags: ["Dashboard", "Analytics", "Reports"],
    preview: <SoftwarePreview />,
    accent: "#22c55e",
    wide: true,
  },
];

/* ══ Preview components — rich animated ══ */

/* 1 ── Design that Converts: dark red bg, large wireframe panels, animated cursor */
function DesignPreview() {
  const WAYPOINTS = [[148,12],[310,45],[260,95],[190,55],[340,110],[148,12]];
  const [cidx, setCidx] = useState(0);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setCidx(p => (p+1) % WAYPOINTS.length), 950);
    const b = setInterval(() => setBlink(p => !p), 550);
    return () => { clearInterval(t); clearInterval(b); };
  }, []);

  const [cx, cy] = WAYPOINTS[cidx];

  return (
    <div style={{
      position: "relative",
      padding: "16px 16px 12px",
      background: "#1a0c08",
      overflow: "hidden",
    }}>

      {/* Animated cursor arrow */}
      <div style={{
        position:   "absolute",
        left:       cx,
        top:        cy,
        zIndex:     20,
        pointerEvents: "none",
        transition: "left 0.9s cubic-bezier(.4,0,.2,1), top 0.9s cubic-bezier(.4,0,.2,1)",
      }}>
        {/* Arrow cursor shape */}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 1l5 12 2-5 5-2L1 1z"
            fill={blink ? "#e8dfc8" : "#c0392b"}
            stroke="#e8dfc8" strokeWidth="0.8"
            style={{ transition: "fill 0.3s" }}
          />
        </svg>
      </div>

      {/* Two wireframe panels side by side */}
      <div style={{ display:"flex", gap:12 }}>

        {/* Panel 1 — nav sidebar */}
        <div style={{
          flex:1,
          border:       "1.5px solid #c0392b",
          borderRadius: 8,
          minHeight:    150,
          padding:      "10px 8px",
          display:      "flex",
          flexDirection:"column",
          gap:          8,
          background:   "rgba(192,57,43,0.04)",
        }}>
          {/* 3 red dots */}
          <div style={{ display:"flex", gap:5, marginBottom:4 }}>
            {[0,1,2].map(i=>(
              <div key={i} style={{
                width:8, height:8, borderRadius:"50%",
                background:"#c0392b", opacity:0.9,
              }}/>
            ))}
          </div>
          {/* Content rows */}
          {[80,55,68,42,60].map((w,i)=>(
            <div key={i} style={{
              height:6, width:`${w}%`,
              background:"#c0392b",
              opacity:0.25+i*0.06,
              borderRadius:3,
            }}/>
          ))}
        </div>

        {/* Panel 2 — content/editor */}
        <div style={{
          flex:1.3,
          border:       "1.5px solid #c0392b",
          borderRadius: 8,
          minHeight:    150,
          padding:      "10px 8px",
          display:      "flex",
          flexDirection:"column",
          gap:          7,
          background:   "rgba(192,57,43,0.04)",
        }}>
          {/* Header bar */}
          <div style={{
            height:18,
            background:"#c0392b22",
            border:"1px solid #c0392b44",
            borderRadius:4,
            marginBottom:3,
          }}/>
          {/* Content lines */}
          {[90,65,78,50,70].map((w,i)=>(
            <div key={i} style={{
              height:6, width:`${w}%`,
              background:"#c0392b",
              opacity:0.22+i*0.05,
              borderRadius:3,
            }}/>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 2 ── Sell Online: credit card mockup top + line chart + live ticking stats */
function SellPreview() {
  const [sales, setSales] = useState(12980);
  const [row1,  setRow1]  = useState(50);
  const [row2,  setRow2]  = useState(83);
  const [pts,   setPts]   = useState([15, 30, 48, 65]);

  useEffect(() => {
    const t = setInterval(() => {
      setSales(v => v + Math.floor(Math.random()*110+30));
      setRow1(v  => v + Math.floor(Math.random()*6+1));
      setRow2(v  => v + Math.floor(Math.random()*9+2));
      setPts(p   => {
        const next = [...p];
        next[next.length-1] = Math.min(next[next.length-1]+3, 88);
        return next;
      });
    }, 700);
    return () => clearInterval(t);
  }, []);

  const W=220, H=68;
  const xStep = W/(pts.length-1);
  const polyPts = pts.map((v,i)=>`${i*xStep},${H-v*H/100}`).join(" ");

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:0 }}>

      {/* ── Credit card mock top ── */}
      <div style={{
        display:    "flex",
        gap:        8,
        padding:    "10px 12px 10px",
        background: "#1a1208",
        alignItems: "center",
      }}>
        {/* Cart icon placeholder */}
        <div style={{
          width:36, height:36,
          background:"#d4a01722",
          border:"1px solid #d4a01744",
          borderRadius:8,
          display:"flex",alignItems:"center",justifyContent:"center",
        }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#d4a017" strokeWidth="2" width="18" height="18">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
        </div>
        {/* Payment/card mockup */}
        <div style={{
          flex:1, height:52,
          background:"linear-gradient(135deg,#2a1e10 0%,#3a2a18 50%,#2a1e10 100%)",
          borderRadius:7,
          border:"1px solid #4a3820",
          display:"flex",alignItems:"center",justifyContent:"flex-end",
          padding:"0 10px",
          gap:6,
          position:"relative",
          overflow:"hidden",
        }}>
          <div style={{ position:"absolute",left:10,top:8,width:22,height:16,background:"#d4a01733",borderRadius:3,border:"1px solid #d4a01744" }}/>
          <div style={{ width:22,height:14,background:"#2a2a2a",borderRadius:3,border:"1px solid #3a3a3a" }}/>
          <div style={{ display:"flex",gap:2 }}>
            {[0,1,2,3].map(i=><div key={i} style={{ width:4,height:4,borderRadius:"50%",background:i<2?"#888":"#555" }}/>)}
          </div>
        </div>
      </div>

      {/* ── Line chart ── */}
      <div style={{ background:"#130e08", padding:"8px 12px 4px", overflow:"hidden" }}>
        <svg width="100%" height="68" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="sellGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.25"/>
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <polygon
            points={`0,${H} ${polyPts} ${(pts.length-1)*xStep},${H}`}
            fill="url(#sellGrad)"
          />
          <polyline points={polyPts} fill="none" stroke="#22c55e" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"/>
          {pts.map((v,i)=>(
            <circle key={i} cx={i*xStep} cy={H-v*H/100} r="3.5" fill="#d4a017"/>
          ))}
          {["€180","€151","€248","€320"].map((l,i)=>(
            <text key={i} x={i*xStep+(i===0?2:-22)} y={H-pts[i]*H/100-6}
              fontSize="7.5" fill="#7a7060" fontFamily="monospace">{l}</text>
          ))}
        </svg>
      </div>

      {/* ── Stats panel ── */}
      <div style={{ background:"#1e1510", padding:"10px 12px" }}>
        <div style={{ fontSize:8, color:"#666", marginBottom:4 }}>Total sales</div>
        <div style={{
          fontFamily:"Shirkhand, cursive",
          fontStyle:"italic", fontWeight:700,
          fontSize:20, color:"#d4a017", marginBottom:6,
          transition:"all 0.25s",
        }}>{sales.toLocaleString()}€</div>

        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:6 }}>
          <div style={{
            display:"flex",alignItems:"center",gap:3,
            background:"#4a9eff18",border:"1px solid #4a9eff44",
            borderRadius:3,padding:"2px 6px",
          }}>
            <span style={{ fontSize:8,color:"#4a9eff" }}>▲</span>
            <span style={{ fontSize:8,color:"#e8dfc8",fontWeight:700 }}>+12%</span>
          </div>
          <span style={{ fontSize:7.5,color:"#555" }}>vs last month</span>
        </div>

        <div style={{ display:"flex",flexDirection:"column",gap:4 }}>
          {[[row1,"#22c55e"],[row2,"#22c55e"]].map(([val,col],i)=>(
            <div key={i} style={{ display:"flex",alignItems:"center",gap:6 }}>
              <span style={{ fontSize:8,color:col }}>●</span>
              <span style={{ fontSize:8,color:"#8a8070" }}>+€{val}</span>
              <span style={{ fontSize:8,color:col,marginLeft:"auto" }}>↗</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3 ── AI & Automation: large pulsing neural network + stats row */
function AIPreview() {
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPulse(p=>(p+1)%8), 450);
    return () => clearInterval(t);
  }, []);

  // More nodes & edges for richer look
  const nodes = [
    [50,15],          // 0 top
    [20,40],[80,40],  // 1,2 middle-top
    [10,68],[45,68],[75,68],[92,55], // 3,4,5,6 middle-bot
    [30,88],[65,88],  // 7,8 bottom
  ];
  const edges = [
    [0,1],[0,2],
    [1,3],[1,4],[2,5],[2,6],
    [3,7],[4,7],[4,8],[5,8],[6,8],
    [1,2],[4,5],
  ];

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:0 }}>

      {/* Neural network — large */}
      <div style={{
        background:"#0d0d18",
        padding:"10px 12px 8px",
        position:"relative",
      }}>
        <svg width="100%" height="120" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
          {/* Glow filter */}
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {edges.map(([a,b],i)=>{
            const active = pulse===i;
            return (
              <line key={i}
                x1={nodes[a][0]} y1={nodes[a][1]}
                x2={nodes[b][0]} y2={nodes[b][1]}
                stroke={active ? "#9b59b6" : "#9b59b633"}
                strokeWidth={active ? "1.8" : "0.8"}
                style={{ transition:"all 0.3s" }}
              />
            );
          })}

          {nodes.map(([x,y],i)=>{
            const active = (pulse % nodes.length)===i;
            return (
              <circle key={i} cx={x} cy={y}
                r={active ? 5.5 : 4}
                fill={active ? "#b07fe0" : "#9b59b6"}
                opacity={active ? 1 : 0.6}
                filter={active ? "url(#glow)" : "none"}
                style={{ transition:"all 0.35s" }}
              />
            );
          })}
        </svg>
      </div>

      {/* Stats row */}
      <div style={{ display:"flex", gap:5, padding:"8px 12px 10px", background:"#0d0d14" }}>
        {[
          { label:"ACCURACY", val:"98.7%",       color:"#9b59b6" },
          { label:"SPEED",    val:"142ms",        color:"#4a9eff" },
          { label:"TRAINING", val:"Epoch 47/58",  color:"#22c55e" },
        ].map(s=>(
          <div key={s.label} style={{
            flex:1, background:"#111118", borderRadius:5,
            padding:"5px 6px", border:"1px solid #1e1e2a",
          }}>
            <div style={{ fontSize:6.5,color:"#444",letterSpacing:"0.06em",marginBottom:2 }}>{s.label}</div>
            <div style={{ fontSize:9.5,fontWeight:700,color:s.color }}>{s.val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 4 ── Websites: browser mockup with sliding layout + dot indicator */
function WebPreview() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide(p => (p + 1) % 3), 1400);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ padding: "10px 12px 12px" }}>
      <div style={{ background: "#1a1814", borderRadius: 8, overflow: "hidden" }}>
        {/* Browser chrome */}
        <div style={{
          background: "#222", padding: "6px 10px",
          display: "flex", alignItems: "center", gap: 5,
        }}>
          {["#ff5f57","#ffbd2e","#28c840"].map((c,i)=>(
            <div key={i} style={{ width:7,height:7,borderRadius:"50%",background:c }}/>
          ))}
          <div style={{
            flex:1, background:"#333", borderRadius:4, height:10,
            marginLeft:8, display:"flex", alignItems:"center", padding:"0 6px",
          }}>
            <span style={{ fontSize:6,color:"#666",fontFamily:"monospace" }}>&lt;div</span>
          </div>
        </div>

        {/* Page body */}
        <div style={{ padding: "10px 10px 6px", background: "#161210" }}>
          {/* Hero block */}
          <div style={{
            height: 36,
            background: slide===0 ? "#2a1810" : slide===1 ? "#1a2218" : "#1e1a10",
            borderRadius: 5, marginBottom: 8,
            transition: "background 0.6s",
          }}/>
          {/* Two-col content */}
          <div style={{ display:"flex",gap:6,marginBottom:7 }}>
            <div style={{
              flex:1.2, height:52,
              background: slide===0 ? "#221410" : slide===1 ? "#141e12" : "#1c1810",
              borderRadius:5,transition:"background 0.6s",
            }}/>
            <div style={{
              flex:1, height:52,
              background: slide===0 ? "#1e1210" : slide===1 ? "#121a10" : "#181410",
              borderRadius:5,transition:"background 0.6s",
            }}/>
          </div>
          {/* Text lines */}
          {[72,50].map((w,i)=>(
            <div key={i} style={{
              height:4,width:`${w}%`,background:"#2a2015",borderRadius:2,marginBottom:3,
            }}/>
          ))}
        </div>

        {/* Dot indicator + code tag */}
        <div style={{
          background:"#111", padding:"6px 10px",
          display:"flex",alignItems:"center",justifyContent:"space-between",
        }}>
          <div style={{ display:"flex",gap:4,alignItems:"center" }}>
            {[0,1,2].map(i=>(
              <div key={i} style={{
                width: i===slide ? 14 : 6, height:5,
                borderRadius:3,
                background: i===slide ? "#d4a017" : "#2a2520",
                transition:"all 0.35s",
              }}/>
            ))}
          </div>
          <div style={{
            fontFamily:"monospace", fontSize:7,
            color:"#7a6050", background:"#1e1a14",
            padding:"2px 7px", borderRadius:3,
          }}>&lt;div class</div>
        </div>
      </div>
    </div>
  );
}

/* 5 ── Custom Software: wide dashboard — matches screenshot exactly */
function SoftwarePreview() {
  const [ops,    setOps]    = useState(16948);
  const [orders, setOrders] = useState(68);
  const bars = [45, 70, 60, 85, 55, 75, 90, 65];

  useEffect(() => {
    const t = setInterval(() => {
      setOps(v    => v + Math.floor(Math.random()*80+20));
      setOrders(v => Math.min(v + Math.floor(Math.random()*2), 92));
    }, 600);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ padding: "12px 16px 14px", display:"flex", flexDirection:"column", gap:10 }}>

      {/* ── Top row: stats card + big bar chart ── */}
      <div style={{ display:"flex", gap:10 }}>

        {/* Stats card */}
        <div style={{
          width:180, flexShrink:0,
          background:"#0a1a0a", borderRadius:8, padding:"12px 14px",
          display:"flex", flexDirection:"column", gap:6,
        }}>
          <div style={{ fontSize:8,color:"#3a6a3a",letterSpacing:"0.12em",textTransform:"uppercase" }}>Active Clients</div>
          <div style={{ fontSize:28,fontWeight:900,color:"#22c55e",lineHeight:1 }}>+234</div>
          <div style={{ display:"flex",alignItems:"center",gap:4 }}>
            <span style={{ fontSize:7,color:"#22c55e" }}>↗ +12%</span>
            <span style={{ fontSize:7,color:"#3a4a3a" }}>vs last month</span>
          </div>
          <div style={{ borderTop:"1px solid #1a2a1a",paddingTop:7,display:"flex",flexDirection:"column",gap:4 }}>
            {[["Premium","87"],["Basic","147"]].map(([l,v])=>(
              <div key={l} style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                <span style={{ fontSize:8,color:"#4a6a4a" }}>{l}</span>
                <span style={{ fontSize:9,fontWeight:700,color:"#e8dfc8" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar chart */}
        <div style={{
          flex:1,
          background:"#0a1a0a", borderRadius:8, padding:"12px 14px",
          display:"flex", alignItems:"flex-end", gap:5,
        }}>
          {bars.map((h,i)=>(
            <div key={i} style={{
              flex:1, height:`${h}%`, minHeight:8,
              background:"#22c55e",
              borderRadius:"3px 3px 0 0",
              opacity:0.5 + i*0.06,
              transition:"height 0.4s ease",
            }}/>
          ))}
        </div>
      </div>

      {/* ── Progress rows ── */}
      <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
        {[
          { label:"Orders",   val:orders, color:"#22c55e", num:"142", dot:"#22c55e" },
          { label:"Invoices", val:42,     color:"#d4a017", num:"+9",  dot:"#d4a017" },
        ].map(r=>(
          <div key={r.label} style={{ display:"flex",alignItems:"center",gap:8 }}>
            <div style={{ fontSize:9,color:"#7a7060",width:52,flexShrink:0 }}>{r.label}</div>
            <div style={{ flex:1,height:5,background:"#1a1a14",borderRadius:3,overflow:"hidden" }}>
              <div style={{
                height:"100%",width:`${r.val}%`,background:r.color,borderRadius:3,
                transition:"width 0.5s ease",
              }}/>
            </div>
            <div style={{ fontSize:7,color:"#555",width:16,textAlign:"right" }}>{r.num}</div>
            <div style={{ fontSize:7,color:r.dot }}>●</div>
          </div>
        ))}
      </div>

      {/* ── Bottom row: tags + operations counter ── */}
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between" }}>
        <div style={{ display:"flex",gap:6 }}>
          {["Dashboard","Analytics","Reports"].map(t=>(
            <span key={t} style={{
              fontFamily:"'Courier New',monospace",
              fontSize:10,color:"#5a7a5a",
              border:"1px solid #1e2e1e",borderRadius:999,
              padding:"3px 10px",
            }}>{t}</span>
          ))}
        </div>

        {/* Operations counter */}
        <div style={{
          background:"#0d1f0d",border:"1px solid #1e3a1e",
          borderRadius:8,padding:"8px 14px",
          display:"flex",flexDirection:"column",alignItems:"flex-end",gap:2,
        }}>
          <div style={{ fontSize:7.5,color:"#3a6a3a" }}>Operations/month</div>
          <div style={{
            fontFamily:"'Shrikhand', cursive",
            fontStyle:"italic",fontWeight:900,
            fontSize:22,color:"#22c55e",lineHeight:1,
            transition:"all 0.3s",
          }}>{ops.toLocaleString()}</div>
          <div style={{ fontSize:7.5,color:"#22c55e" }}>↗ Automated</div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   SERVICE CARD COMPONENT
══════════════════════════════════════ */
function ServiceCard({ svc, delay, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const [ref, vis] = useReveal(0.1);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:      hovered ? "#1e1410" : "#161210",
        border:          `1px solid ${hovered ? svc.accent + "55" : "#2a2018"}`,
        borderRadius:    14,
        overflow:        "hidden",
        cursor:          "default",
        transition:      "all 0.4s cubic-bezier(.4,0,.2,1)",
        transform:       vis ? (hovered && !isMobile ? "translateY(-6px)" : "translateY(0)") : "translateY(32px)",
        opacity:         vis ? 1 : 0,
        transitionDelay: vis ? `${delay}ms` : "0ms",
        boxShadow:       hovered ? `0 16px 48px ${svc.accent}22` : "none",
        display:         "flex",
        flexDirection:   "column",
      }}
    >
      {/* Top section */}
      <div style={{ padding: isMobile ? "18px 16px 12px" : "22px 22px 14px" }}>
        <div style={{
          color:         svc.iconColor,
          marginBottom:  12,
          transition:    "transform 0.3s",
          transform:     hovered ? "scale(1.12)" : "scale(1)",
          display:       "inline-block",
        }}>
          {svc.icon}
        </div>

        <div style={{
          fontFamily:  "'Shrikhand', cursive",
          fontStyle:   "italic",
          fontWeight:  700,
          fontSize:    isMobile ? 18 : svc.wide ? 22 : 20,
          color:       "#e8dfc8",
          marginBottom: 8,
          lineHeight:  1.2,
        }}>
          {svc.title}
        </div>

        <div style={{
          fontFamily: "'Crimson Text', Georgia, serif",
          fontSize:   isMobile ? 13 : 14.5,
          color:      "#7a7060",
          lineHeight: 1.65,
        }}>
          {svc.desc}
        </div>
      </div>

      {/* Preview — always visible */}
      <div style={{
        borderTop: `1px solid ${svc.accent}22`,
      }}>
        {svc.preview}
      </div>

      {/* Tags */}
      {svc.tags && (
        <div style={{
          padding:    "10px 22px 16px",
          display:    "flex",
          flexWrap:   "wrap",
          gap:        7,
          marginTop:  "auto",
        }}>
          {svc.tags.map(t => (
            <span key={t} style={{
              fontFamily:  "'Courier New', monospace",
              fontSize:    10,
              color:       hovered ? "#a09080" : "#5a5048",
              border:      `1px solid ${hovered ? "#3a3028" : "#252018"}`,
              borderRadius: 999,
              padding:     "3px 10px",
              transition:  "all 0.3s",
            }}>{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════
   CATALOG — 3 rows of moving marquee cards
══════════════════════════════════════ */

/* All catalog items — split into 3 rows */
const ROW1 = [
  { letter: "C", color: "#c0392b", title: "Custom Order Management",    desc: "Tailor-made system to manage the entire order cycle, from..." },
  { letter: "C", color: "#c0392b", title: "Custom CRM for SMBs",        desc: "Stop chasing customers. Let the system do the dirty work for you." },
  { letter: "B", color: "#d4a017", title: "Business KPI Dashboards",    desc: "Make decisions based on data, not feelings. Visualize your..." },
  { letter: "C", color: "#c0392b", title: "Customer Email Automation",  desc: "Improve post-sales experience and increase repeat purchases..." },
  { letter: "C", color: "#c0392b", title: "Construction Management",    desc: "Control costs, materials, and deadlines of your construction..." },
  { letter: "S", color: "#d4a017", title: "Spare Parts & Warranty",     desc: "Track active warranties and manage spare parts inventory..." },
];
const ROW2 = [
  { letter: "A", color: "#d4a017", title: "AI Customer Support Int...", desc: "Answer your customers instantly 24/7 with AI agents who truly..." },
  { letter: "R", color: "#c0392b", title: "Rental Management Soft...",  desc: "Optimize fleet and equipment availability in real-time." },
  { letter: "C", color: "#22c55e", title: "Corporate E-learning Pla...",desc: "Organize company knowledge and train your employees at..." },
  { letter: "I", color: "#d4a017", title: "Invoicing Software for Pr...",desc: "Automate billing and debt collection for law firms,..." },
  { letter: "E", color: "#c0392b", title: "Expense Analysis Autom...",  desc: "Eliminate paper expense reports and track every company spend..." },
  { letter: "F", color: "#22c55e", title: "Fleet Management Soft...",   desc: "Optimize management costs, fuel consumption, and logistics of..." },
];
const ROW3 = [
  { letter: "A", color: "#9b59b6", title: "AI Sentiment Analysis",      desc: "Monitor what people say about you online and anticipate trend..." },
  { letter: "A", color: "#c0392b", title: "Access Control & Badge ...", desc: "Manage physical access and security of your company with a..." },
  { letter: "E", color: "#22c55e", title: "Executive Report Autom...",  desc: "Automatically generate comprehensive management..." },
  { letter: "C", color: "#c0392b", title: "Corporate Event Manage...",  desc: "Organize conferences, trade shows, and corporate meetings..." },
  { letter: "P", color: "#d4a017", title: "Project Collaboration Pla...",desc: "Coordinate complex projects with clients, partners, and su..." },
  { letter: "S", color: "#c0392b", title: "Sales Pipeline Tracker",     desc: "Visualize and manage your entire sales funnel in real-time..." },
];

/* Single catalog card — no scroll reveal needed inside marquee */
function CatalogCard({ item }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:   hovered ? "#1e1814" : "#161210",
        border:       `1px solid ${hovered ? "#3a2e24" : "#252018"}`,
        borderRadius: 10,
        padding:      "14px 16px",
        cursor:       "default",
        transition:   "all 0.3s cubic-bezier(.4,0,.2,1)",
        transform:    hovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow:    hovered ? "0 8px 28px rgba(0,0,0,0.4)" : "none",
        display:      "flex",
        gap:          12,
        alignItems:   "flex-start",
        width:        260,
        flexShrink:   0,
      }}
    >
      <div style={{
        width: 30, height: 30, borderRadius: "50%",
        background: item.color + "22",
        border:     `1px solid ${item.color}66`,
        display:    "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Arial Black', sans-serif",
        fontSize:   12, fontWeight: 900, color: item.color,
        flexShrink: 0,
      }}>{item.letter}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{
          fontFamily:   "'Shrikhand', cursive",
          fontWeight:   700,
          fontSize:     13,
          color:        hovered ? "#e8dfc8" : "#c8bfb2",
          marginBottom: 4,
          lineHeight:   1.3,
          transition:   "color 0.3s",
          whiteSpace:   "nowrap",
          overflow:     "hidden",
          textOverflow: "ellipsis",
        }}>{item.title}</div>
        <div style={{
          fontFamily:   "'Crimson Text', Georgia, serif",
          fontSize:     12,
          color:        "#5a5048",
          lineHeight:   1.5,
          display:      "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow:     "hidden",
        }}>{item.desc}</div>
      </div>
    </div>
  );
}

/* One marquee row — items scroll left continuously */
function CatalogMarqueeRow({ items, speed = 35, pauseOnHover = true, direction = "left" }) {
  const trackRef  = useRef(null);
  const posRef    = useRef(0);
  const pausedRef = useRef(false);
  const rafRef    = useRef(null);

  const doubled = [...items, ...items];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const halfWidth = track.scrollWidth / 2;

    // ✅ Start positions different
    posRef.current = direction === "left" ? 0 : -halfWidth;

    const tick = () => {
      if (!pausedRef.current) {

        if (direction === "left") {
          posRef.current -= speed / 60;

          if (Math.abs(posRef.current) >= halfWidth) {
            posRef.current = 0;
          }

        } else {
          posRef.current += speed / 60;

          if (posRef.current >= 0) {
            posRef.current = -halfWidth;
          }
        }

        track.style.transform = `translateX(${posRef.current}px)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed, direction]);

  return (
    <div
      style={{ overflow: "hidden", width: "100%", position: "relative" }}
      onMouseEnter={() => { if (pauseOnHover) pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
    >
      <div
        ref={trackRef}
        style={{
          display: "flex",
          gap: 10,
          width: "max-content",
          willChange: "transform",
          paddingBottom: 2,
        }}
      >
        {doubled.map((item, i) => <CatalogCard key={i} item={item} />)}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   MAIN SERVICES PAGE
══════════════════════════════════════ */
export default function Services({ navbarHeight = 64 }) {
  const width     = useWindowWidth();
  const isMobile  = width < 600;
  const isTablet  = width >= 600 && width < 960;
  const isDesktop = width >= 960;

  const [headRef, headVis] = useReveal(0.08);
  const [ctaRef,  ctaVis]  = useReveal(0.08);

  const sectionPad = isMobile ? "48px 18px" : isTablet ? "60px 5vw" : "72px 7vw";



  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        html,body{background:#111009;-webkit-text-size-adjust:100%;}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#111009}
        ::-webkit-scrollbar-thumb{background:#c0392b55;border-radius:3px}
      `}</style>

      <div style={{ paddingTop: navbarHeight, background: "#111009", minHeight: "100vh" }}>

        {/* ══ HERO HEADER ══ */}
        <div style={{ padding: sectionPad, paddingBottom: 0 }}>
          <div
            ref={headRef}
            style={{
              transition: "all 0.9s cubic-bezier(.4,0,.2,1)",
              opacity:    headVis ? 1 : 0,
              transform:  headVis ? "translateY(0)" : "translateY(40px)",
              maxWidth:   820,
              marginBottom: isMobile ? 12 : 20,
            }}
          >
            <h1 style={{
              fontFamily:  "'Shrikhand', cursive",
              fontStyle:   "italic",
              fontWeight:  400,
              fontSize:    isMobile ? "clamp(32px,9vw,48px)" : isTablet ? "clamp(42px,7vw,68px)" : "clamp(52px,6vw,62px)",
              lineHeight:  1.1,
              marginBottom: 0,
            }}>
              <span style={{ color: "#e8dfc8" }}>Digital Solutions<br /></span>
              <span style={{ color: "#c0392b" }}>Without Compromise</span>
            </h1>
          </div>

          <div style={{
            transition:      "all 0.9s cubic-bezier(.4,0,.2,1) 0.2s",
            opacity:         headVis ? 1 : 0,
            transform:       headVis ? "translateY(0)" : "translateY(24px)",
            marginBottom:    isMobile ? 36 : 52,
          }}>
            <p style={{
              fontFamily: "'Crimson Text', Georgia, serif",
              fontSize:   isMobile ? 15 : 17,
              color:      "#7a7060",
              lineHeight: 1.7,
              marginTop:  16,
            }}>
              <strong style={{ color: "#e8dfc8" }}>Advanced technology</strong>
              {" and "}
              <em style={{ color: "#c0392b" }}>premium design.</em>
              <br />
              We build the{" "}
              <strong style={{ color: "#e8dfc8", fontStyle: "italic" }}>tools</strong>
              {" for your "}
              <strong style={{
                color:               "#e8dfc8",
                textDecoration:      "underline",
                textUnderlineOffset: 4,
              }}>future</strong>.
            </p>
          </div>

          {/* ══ SERVICES GRID ══ */}
          {isDesktop ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Row 1: Design(2fr) | Sell(1fr) | AI(1fr) */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 14 }}>
                <ServiceCard svc={SERVICES[0]} delay={0}   isMobile={false} />
                <ServiceCard svc={SERVICES[1]} delay={80}  isMobile={false} />
                <ServiceCard svc={SERVICES[2]} delay={160} isMobile={false} />
              </div>
              {/* Row 2: Websites(1fr) | Custom Software(3fr) — matches screenshot exactly */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: 14 }}>
                <ServiceCard svc={SERVICES[3]} delay={240} isMobile={false} />
                <ServiceCard svc={SERVICES[4]} delay={320} isMobile={false} />
              </div>
            </div>
          ) : isTablet ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {SERVICES.map((svc, i) => (
                <ServiceCard key={svc.id} svc={svc} delay={i * 60} isMobile={false} />
              ))}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {SERVICES.map((svc, i) => (
                <ServiceCard key={svc.id} svc={svc} delay={0} isMobile={true} />
              ))}
            </div>
          )}
        </div>

        {/* ══ CTA SECTION ══ */}
        <div style={{ padding: sectionPad, paddingTop: isMobile ? 56 : 80 }}>
          <div
            ref={ctaRef}
            style={{
              transition: "all 0.9s cubic-bezier(.4,0,.2,1)",
              opacity:    ctaVis ? 1 : 0,
              transform:  ctaVis ? "translateY(0)" : "translateY(32px)",
            }}
          >
            {/* Badge */}
            <div style={{
              display:      "inline-flex",
              alignItems:   "center",
              gap:          6,
              background:   "#c0392b22",
              border:       "1px solid #c0392b44",
              borderRadius: 999,
              padding:      "5px 14px",
              marginBottom: 20,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#c0392b" }} />
              <span style={{
                fontFamily:    "'Courier New', monospace",
                fontSize:      10,
                letterSpacing: "0.2em",
                color:         "#c0392b",
                textTransform: "uppercase",
                fontWeight:    600,
              }}>60+ Solutions</span>
            </div>

            <h2 style={{
              fontFamily:  "'Shrikhand', cursive",
              fontStyle:   "italic",
              fontWeight:  200,
              fontSize:    isMobile ? "clamp(24px,7vw,36px)" : "clamp(32px,4vw,34px)",
              lineHeight:  1.15,
              marginBottom: 12,
            }}>
              <span style={{ color: "#e8dfc8" }}>Looking for Something </span>
              <span style={{ color: "#c0392b" }}>More Specific?</span>
            </h2>

            <p style={{
              fontFamily:   "'Crimson Text', Georgia, serif",
              fontSize:     isMobile ? 14 : 16,
              color:        "#7a7060",
              marginBottom: 28,
            }}>
              Explore our catalog of custom software solutions for your business.
            </p>

            {/* Buttons */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <CTAButton label="Explore Solutions →" filled />
              <CTAButton label="Consultancy →" filled={false} />
            </div>
          </div>
        </div>

        {/* ══ CATALOG MARQUEE — 3 rows ══ */}
        <div style={{ paddingBottom: 80, overflow: "hidden" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <CatalogMarqueeRow items={ROW1} speed={38} direction="left" />
            <CatalogMarqueeRow items={ROW2} speed={28} direction="right" />
            <CatalogMarqueeRow items={ROW3} speed={34} direction="left" />
          </div>
        </div>

      </div>
    </>
  );
}

/* ══ CTA Button ══ */
function CTAButton({ label, filled }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily:   "'Courier New', monospace",
        fontSize:     13,
        fontWeight:   700,
        letterSpacing: "0.06em",
        padding:      "12px 28px",
        borderRadius: 999,
        border:       filled ? "none" : "1px solid #3a3028",
        background:   filled
                        ? (hov ? "#a02820" : "#c0392b")
                        : (hov ? "#1e1814" : "transparent"),
        color:        filled ? "#fff" : (hov ? "#e8dfc8" : "#8a8070"),
        cursor:       "pointer",
        transition:   "all 0.25s",
        transform:    hov ? "translateY(-2px)" : "translateY(0)",
        boxShadow:    hov && filled ? "0 8px 24px rgba(192,57,43,0.3)" : "none",
      }}
    >
      {label}
    </button>
  );
}