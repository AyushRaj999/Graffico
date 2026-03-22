
import { useState, useEffect, useRef } from "react";
import Services from "./Services";
import Project  from "./Project";
import Team     from "./Team";
import Blog     from "./Blog";
import FAQ      from "./FAQ";
import Contact  from "./Contact";
import HeroPage from "./HeroPage";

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
        const h = () => setWidth(window.innerWidth);
        window.addEventListener("resize", h);
        return () => window.removeEventListener("resize", h);
    }, []);
    return width;
}

const IconBolt   = () => (<svg viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>);
const IconClock  = () => (<svg viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>);
const IconChart  = () => (<svg viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>);
const IconHeart  = () => (<svg viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>);
const IconTrend  = () => (<svg viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>);
const IconBoltSm = () => (<svg viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>);
const IconRibbon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>);
const Star = () => <span style={{ color:"#d4a017", fontSize:18 }}>★</span>;

function FeatureCard({ icon, title, desc, delay=0, isMobile }) {
    const [hovered, setHovered] = useState(false);
    const [ref, visible] = useReveal();
    return (
        <div ref={ref} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} style={{
            background: hovered?"#2a1f1a":"#1e1714", border:`1px solid ${hovered?"#c0392b55":"#2e2520"}`,
            borderRadius:14, padding: isMobile?"20px 16px":"28px 24px", cursor:"default",
            transition:"all 0.35s cubic-bezier(.4,0,.2,1)",
            transform: visible?(hovered&&!isMobile?"translateY(-6px) scale(1.02)":"translateY(0)"):"translateY(30px)",
            opacity: visible?1:0, transitionDelay: visible?`${delay}ms`:"0ms",
            boxShadow: hovered?"0 12px 40px rgba(192,57,43,0.18)":"none",
        }}>
            <div style={{ width:40, height:40, background:hovered?"#3a1a18":"#2a1714", borderRadius:9, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:isMobile?12:18, transition:"background 0.3s" }}>{icon}</div>
            <div style={{ fontFamily:"Shrikhand", fontWeight:700, fontSize:isMobile?15:17, color:"#e8dfc8", marginBottom:8, lineHeight:1.3 }}>{title}</div>
            <div style={{ fontFamily:"'sans-serif'", fontSize:isMobile?13.5:15, color:"#8a7f74", lineHeight:1.65 }}>{desc}</div>
        </div>
    );
}

function StatCard({ icon, value, label, delay=0, isMobile }) {
    const [hovered, setHovered] = useState(false);
    const [ref, visible] = useReveal();
    return (
        <div ref={ref} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} style={{
            background: hovered?"#2a1f1a":"#1e1714", border:`1px solid ${hovered?"#c0392b66":"#2e2520"}`,
            borderRadius:14, padding:isMobile?"22px 16px":"32px 28px", textAlign:"center", cursor:"default",
            transition:"all 0.35s cubic-bezier(.4,0,.2,1)",
            transform: visible?(hovered&&!isMobile?"translateY(-6px) scale(1.03)":"translateY(0)"):"translateY(30px)",
            opacity: visible?1:0, transitionDelay: visible?`${delay}ms`:"0ms",
            boxShadow: hovered?"0 16px 48px rgba(192,57,43,0.2)":"none",
        }}>
            <div style={{ marginBottom:10 }}>{icon}</div>
            <div style={{ fontFamily:"Shrikhand", fontStyle:"italic", fontWeight:700, fontSize:isMobile?30:42, color:"#e8dfc8", lineHeight:1, marginBottom:6 }}>{value}</div>
            <div style={{ fontFamily:"'sans-serif'", fontSize:isMobile?11:14, color:"#7a7068", letterSpacing:"0.08em", textTransform:"uppercase" }}>{label}</div>
        </div>
    );
}

function TestiCard({ stars, quote, highlight, hlLabel, name, role, company, delay=0, isMobile }) {
    const [hovered, setHovered] = useState(false);
    const [ref, visible] = useReveal();
    return (
        <div ref={ref} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} style={{
            background: hovered?"#2a1f1a":"#1e1714", border:`1px solid ${hovered?"#c0392b55":"#2e2520"}`,
            borderRadius:14, padding:isMobile?"20px 16px":"28px 26px", cursor:"default",
            transition:"all 0.35s cubic-bezier(.4,0,.2,1)",
            transform: visible?(hovered&&!isMobile?"translateY(-6px) scale(1.02)":"translateY(0)"):"translateY(32px)",
            opacity: visible?1:0, transitionDelay: visible?`${delay}ms`:"0ms",
            boxShadow: hovered?"0 12px 40px rgba(192,57,43,0.15)":"none",
            display:"flex", flexDirection:"column", gap:12,
        }}>
            <div style={{ display:"flex", gap:2 }}>{Array.from({length:stars}).map((_,i)=><Star key={i}/>)}</div>
            <div style={{ fontFamily:"'sans-serif'", fontSize:isMobile?14:16, color:"#c8bfb2", lineHeight:1.7, fontStyle:"italic" }}>"{quote}"</div>
            <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
                <span style={{ fontFamily:"'Shrikhand', cursive", fontWeight:700, fontSize:isMobile?22:28, color:"#c0392b", fontStyle:"italic" }}>{highlight}</span>
                <span style={{ fontFamily:"'sans-serif'", fontSize:12, color:"#7a7068", letterSpacing:"0.1em", textTransform:"uppercase" }}>{hlLabel}</span>
            </div>
            <div style={{ borderTop:"1px solid #2e2520", paddingTop:12 }}>
                <div style={{ fontFamily:"'Shrikhand', cursive", fontWeight:700, fontSize:isMobile?13:15, color:"#e8dfc8" }}>{name}</div>
                <div style={{ fontFamily:"'sans-serif'", fontSize:13, color:"#7a7068" }}>{role} · <em>{company}</em></div>
            </div>
        </div>
    );
}

function Section1({ width }) {
    const isMobile  = width < 600;
    const isDesktop = width >= 960;
    const [headRef, headVisible] = useReveal(0.08);
    const [textRef, textVisible] = useReveal(0.08);
    const pad  = isMobile?"52px 18px 64px":width<960?"64px 5vw":"80px 6vw";
    const hfs  = isMobile?"clamp(26px,7vw,36px)":width<960?"clamp(30px,5vw,44px)":"clamp(32px,3.2vw,52px)";
    const bfs  = isMobile?15:17;
    const gap  = isMobile?10:14;
    return (
        <section id="section1" style={{ minHeight:"100vh", background:"#16100d", display:"flex", alignItems:"center", padding:pad }}>
            <div style={{ display:"grid", gridTemplateColumns:isDesktop?"1fr 1fr":"1fr", gap:isDesktop?"6vw":40, width:"100%", maxWidth:1200, margin:"0 auto" }}>
                <div style={{ display:"flex", flexDirection:"column", justifyContent:"center", gap:24 }}>
                    <div ref={headRef} style={{ fontFamily:"'Shrikhand', cursive", fontWeight:700, fontStyle:"italic", fontSize:hfs, lineHeight:1.2, transition:"all 0.9s cubic-bezier(.4,0,.2,1)", opacity:headVisible?1:0, transform:headVisible?"translateY(0)":"translateY(40px)" }}>
                        <span style={{ color:"#e8dfc8" }}>Your business is ready<br/>to scale,</span><br/>
                        <span style={{ color:"#c0392b" }}>but is your tech stack<br/>holding you back?</span>
                    </div>
                    <div ref={textRef} style={{ transition:"all 0.9s cubic-bezier(.4,0,.2,1) 0.2s", opacity:textVisible?1:0, transform:textVisible?"translateY(0)":"translateY(24px)" }}>
                        <p style={{ fontFamily:"'sans-serif'", fontSize:bfs, color:"#8a7f74", lineHeight:1.75, marginBottom:20 }}>
                            Companies lose <span style={{ color:"#c0392b", fontStyle:"italic" }}>countless hours</span> to{" "}
                            <strong style={{ color:"#e8dfc8" }}>manual processes</strong>, human errors, and a digital presence{" "}
                            <strong style={{ color:"#e8dfc8", textDecoration:"underline", textUnderlineOffset:4 }}>that doesn't reflect</strong> their true value.
                        </p>
                        <div style={{ borderLeft:"3px solid #c0392b", paddingLeft:18, fontFamily:"'sans-serif'", fontSize:bfs, color:"#8a7f74", lineHeight:1.75 }}>
                            Graffico builds <em style={{ color:"#e8dfc8" }}>tailor-made solutions</em>: websites, apps, and automations that{" "}
                            <span style={{ color:"#c0392b", fontWeight:700 }}>streamline operations</span>, renew your brand and make your business{" "}
                            <strong style={{ color:"#e8dfc8", textDecoration:"underline", textUnderlineOffset:4 }}>faster and</strong> more profitable.
                        </div>
                    </div>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap ,  }}>
                    <FeatureCard icon={<IconBolt />}  title="A brand that converts"    desc="A cutting-edge web presence that commands attention and builds lasting trust."                 delay={0}   isMobile={isMobile}/>
                    <FeatureCard icon={<IconClock />} title="Reclaim your time"         desc="Eliminate errors and recover valuable hours by automating repetitive, manual tasks."         delay={100} isMobile={isMobile}/>
                    <FeatureCard icon={<IconChart />} title="Scalability without chaos" desc="Build processes ready to scale without the immediate need for additional headcount."         delay={200} isMobile={isMobile}/>
                    <FeatureCard icon={<IconHeart />} title="True partnership"          desc="Interconnected tools and a dedicated team supporting you before, during, and after launch." delay={300} isMobile={isMobile}/>
                </div>
            </div>
        </section>
    );
}

function Section2({ width }) {
    const isMobile = width < 600;
    const isTablet = width >= 600 && width < 960;
    const [headRef, headVisible] = useReveal(0.08);
    const pad  = isMobile?"52px 18px 64px":isTablet?"64px 5vw":"80px 6vw";
    const hfs  = isMobile?"clamp(24px,7vw,32px)":isTablet?"clamp(28px,5vw,44px)":"clamp(30px,4vw,58px)";
    const sc   = isMobile?"1fr":"repeat(3,1fr)";
    const tc   = isMobile?"1fr":isTablet?"1fr 1fr":"repeat(3,1fr)";
    const gap  = isMobile?10:14;
    return (
        <section id="section2" style={{ minHeight:"100vh", background:"#13100d", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:pad }}>
            <div style={{ width:"100%", maxWidth:1200, margin:"0 auto" }}>
                <div ref={headRef} style={{ textAlign:"center", marginBottom:isMobile?32:52, transition:"all 1s cubic-bezier(.4,0,.2,1)", opacity:headVisible?1:0, transform:headVisible?"translateY(0)":"translateY(36px)", padding:isMobile?"0 4px":"0" }}>
                    <h2 style={{ fontFamily:"'Shrikhand', cursive", fontWeight:700, fontStyle:"italic", fontSize:hfs, lineHeight:1.15, marginBottom:isMobile?12:16 }}>
                        <span style={{ color:"#e8dfc8" }}>Concrete results, </span>
                        <span style={{ color:"#c0392b", textDecoration:"underline dotted", textUnderlineOffset:6 }}>not just promises.</span>
                    </h2>
                    <p style={{ fontFamily:"'sans-serif'", fontSize:isMobile?15:18, color:"#8a7f74" }}>
                        Transforming complexity into <strong style={{ color:"#e8dfc8", textDecoration:"underline", textUnderlineOffset:4 }}>measurable impact</strong>.
                    </p>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:sc, gap, marginBottom:gap, fontFamily:"'Shrikhand', cursive" }}>
                    <StatCard icon={<IconTrend />}  value="300%"    label="Average Growth"        delay={0}   isMobile={isMobile}/>
                    <StatCard icon={<IconBoltSm />} value="4 Weeks" label="Average Delivery Time" delay={120} isMobile={isMobile}/>
                    <StatCard icon={<IconRibbon />} value="98%"     label="Satisfied Clients"     delay={240} isMobile={isMobile}/>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:tc, gap }}>
                    <TestiCard stars={5} quote="We automated 90% of repetitive tasks. A total game-changer for our customer care operations."   highlight="90%" hlLabel="Automation" name="Marco R." role="CEO"                company="Studio Legale Associato" delay={0}   isMobile={isMobile}/>
                    <TestiCard stars={5} quote="The manual workload has been drastically reduced. Now the team can focus on strategic growth."   highlight="60%" hlLabel="Efficiency" name="Sara B."  role="Operations Manager" company="Agenzia Digitale"        delay={120} isMobile={isMobile}/>
                    <TestiCard stars={4} quote="The investment paid off in weeks. The ROI was immediate, clear, and measurable."                 highlight="3x"  hlLabel="ROI"        name="Luca V."  role="Founder"            company="E-commerce Fashion"       delay={240} isMobile={isMobile}/>
                </div>
            </div>
        </section>
    );
}

export default function Home() {
    const width = useWindowWidth();
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&display=swap');
                *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
                html{scroll-behavior:smooth;background:#111009;}
                body{background:#111009;-webkit-text-size-adjust:100%;margin:0;padding:0;}
                ::-webkit-scrollbar{width:5px}
                ::-webkit-scrollbar-track{background:#111009}
                ::-webkit-scrollbar-thumb{background:#c0392b55;border-radius:3px}
            `}</style>

            {/* ✅ id="hero" — for scroll detection */}
            <div id="hero"><HeroPage /></div>

            <Section1 width={width} />
            <Section2 width={width} />

            {/* ✅ Each section wrapped with its id */}
            <div id="services"><Services /></div>
            <div id="projects"><Project /></div>
            <div id="team"><Team /></div>
            <div id="blog"><Blog /></div>
            <div id="faq"><FAQ /></div>
            <div id="contact"><Contact /></div>
        </>
    );
}