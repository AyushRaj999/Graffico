
import { useState, useEffect, useRef } from "react";

const Noise = () => <div style={styles.noise} />;

/* ══ Word Animation ══ */
const WORDS = [
    { id:"w0", text:"We",          red:false },
    { id:"w1", text:"are",         red:false },
    { id:"w2", text:"developers",  red:false },
    { id:"w3", text:"and",         red:false },
    { id:"w4", text:"architects",  red:false },
    { id:"w5", text:"of",          red:false },
    { id:"w6", text:"efficiency.", red:true  },
];
const HOLD = [500,520,700,500,700,500,850];
const GAP  = 80;

function WordStage({ onDone }) {
    const [phase, setPhase] = useState({ idx:0, state:"idle" });

    useEffect(() => {
        const t = setTimeout(() => setPhase({ idx:0, state:"show" }), 600);
        return () => clearTimeout(t);
    }, []);
    useEffect(() => {
        if (phase.state !== "show") return;
        const t = setTimeout(() => setPhase(p=>({...p, state:"hide"})), HOLD[phase.idx]);
        return () => clearTimeout(t);
    }, [phase]);
    useEffect(() => {
        if (phase.state !== "hide") return;
        const t = setTimeout(() => {
            const next = phase.idx + 1;
            if (next >= WORDS.length) onDone();
            else setPhase({ idx:next, state:"show" });
        }, GAP);
        return () => clearTimeout(t);
    }, [phase, onDone]);

    return (
        <div style={styles.wordStage}>
            {WORDS.map((w,i) => {
                const isActive = phase.idx === i;
                const isShow   = isActive && phase.state === "show";
                const isHide   = isActive && phase.state === "hide";
                return (
                    <div key={w.id} style={{
                        ...styles.bigWord,
                        color:      w.red ? "#c0392b" : "#e8dfc8",
                        opacity:    isShow ? 1 : 0,
                        transform:  isShow ? "translateY(0) scale(1)"
                                  : isHide ? "translateY(-35px) scale(1.04)"
                                  : "translateY(40px) scale(.95)",
                        transition: "opacity .45s ease, transform .45s ease",
                    }}>{w.text}</div>
                );
            })}
        </div>
    );
}

/* ══ Team Diagram ══ */
function TeamDiagram({ visible }) {
    return (
        <div className="team-right-box" style={{
            ...styles.teamRight,
            opacity:    visible ? 1 : 0,
            transform:  visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity .8s ease .3s, transform .8s ease .3s",
        }}>
            <svg style={styles.diagramSvg} viewBox="0 0 500 360">
                <line x1="115" y1="120" x2="250" y2="300" stroke="#3a3028" strokeWidth="1.5" strokeDasharray="5 4">
                    <animate attributeName="strokeDashoffset" from="100" to="0" dur="1.4s" fill="freeze"/>
                </line>
                <line x1="385" y1="120" x2="250" y2="300" stroke="#3a3028" strokeWidth="1.5" strokeDasharray="5 4">
                    <animate attributeName="strokeDashoffset" from="100" to="0" dur="1.4s" fill="freeze"/>
                </line>
            </svg>

            <div style={{ ...styles.avatar, left:"4%", top:"8%" }}>
                <div style={styles.avatarRing}>
                    <img src="https://us.123rf.com/450wm/tverdohlib/tverdohlib2009/tverdohlib200900953/155405726-bearded-man-with-long-beard-and-moustache-in-barbershop.jpg?ver=6"
                        alt="Lorenzo" style={{ width:"100%", height:"100%", borderRadius:"50%", objectFit:"cover" }}/>
                    <div style={{ ...styles.avatarOverlay, background:"linear-gradient(160deg,#2a2018 0%,transparent 60%)" }}/>
                </div>
                <div style={styles.avatarName}>Lorenzo</div>
            </div>

            <div style={{ ...styles.avatar, right:"4%", top:"8%" }}>
                <div style={{ ...styles.avatarRing, background:"#1c2430" }}>
                    <img src="https://www.stryx.com/cdn/shop/articles/man-looking-attractive.jpg?v=1666662774"
                        alt="Andrea" style={{ width:"100%", height:"100%", borderRadius:"50%", objectFit:"cover" }}/>
                    <div style={{ ...styles.avatarOverlay, background:"linear-gradient(160deg,#1c2430 0%,transparent 60%)" }}/>
                </div>
                <div style={styles.avatarName}>Andrea</div>
            </div>

            <div style={styles.teamPill}>Team</div>
        </div>
    );
}

/* ══ Marquee ══ */
const MARQUEE_ITEMS = ["CSS WINNER","100/100 LIGHTHOUSE","AWWWARDS","GSAP SHOWCASE","CSSDA"];
function Marquee() {
    const doubled = [...MARQUEE_ITEMS,...MARQUEE_ITEMS,...MARQUEE_ITEMS,...MARQUEE_ITEMS];
    return (
        <div style={styles.marqueeSection}>
            <div style={styles.marqueeLabel}>Awards &amp; Performance</div>
            <div style={styles.marqueeTrack}>
                {doubled.map((item,i) => (
                    <div key={i} style={styles.marqueeItem}>
                        <span style={styles.marqueeText}>{item}</span>
                        <span style={styles.marqueeDot}>✦</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ══ Team Content ══ */
function TeamContent({ visible, navbarHeight }) {
    return (
        <div style={{ ...styles.mainContent, paddingTop:navbarHeight, opacity:visible?1:0, transition:"opacity .9s ease" }}>
            <section className="team-section-inner" style={styles.teamSection}>

                <div className="team-left-box" style={styles.teamLeft}>
                    <h1 className="team-heading-text" style={{
                        ...styles.teamHeading,
                        opacity:    visible?1:0,
                        transform:  visible?"translateY(0)":"translateY(24px)",
                        transition: "opacity .8s ease, transform .8s ease",
                    }}>
                        We are developers<br/>
                        and architects of{" "}
                        <span style={{ color:"#c0392b" }}>efficiency.</span>
                    </h1>

                    <p className="team-body-text" style={{
                        ...styles.teamBody,
                        opacity:    visible?1:0,
                        transform:  visible?"translateY(0)":"translateY(24px)",
                        transition: "opacity .8s ease .1s, transform .8s ease .1s",
                    }}>
                        We build end-to-end solutions by merging{" "}
                        <strong style={{ color:"#e8dfc8" }}>AI</strong>,{" "}
                        <strong style={{ color:"#e8dfc8" }}>software engineering</strong> and{" "}
                        <strong style={{ color:"#e8dfc8" }}>operational design</strong>.
                    </p>

                    <p className="team-body-text" style={{
                        ...styles.teamBody,
                        opacity:    visible?1:0,
                        transform:  visible?"translateY(0)":"translateY(24px)",
                        transition: "opacity .8s ease .2s, transform .8s ease .2s",
                    }}>
                        We specialize in transforming complex business problems into elegant
                        digital solutions. We don't just write code: we design the entire
                        ecosystem to drive your business forward.
                    </p>
                </div>

                <TeamDiagram visible={visible}/>
            </section>
            <Marquee/>
        </div>
    );
}

/* ══ ROOT ══ */
export default function Team({ navbarHeight = 64 }) {
    const [stageDone,  setStageDone]  = useState(false);
    const [stageGone,  setStageGone]  = useState(false);
    const [secVisible, setSecVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setSecVisible(true); obs.disconnect(); } },
            { threshold: 0.2 }
        );
        if (sectionRef.current) obs.observe(sectionRef.current);
        return () => obs.disconnect();
    }, []);

    const handleDone = () => {
        setStageDone(true);
        setTimeout(() => setStageGone(true), 700);
    };

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700;0,700&display=swap');
                @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }

                /* ── Tablet ≤900px ── */
                @media (max-width:900px) {
                    .team-section-inner {
                        flex-direction:column !important;
                        padding:52px 6vw 64px !important;
                        gap:48px !important;
                        align-items:flex-start !important;
                        min-height:unset !important;
                    }
                    .team-left-box {
                        flex:unset !important;
                        max-width:100% !important;
                        width:100% !important;
                    }
                    .team-right-box {
                        width:100% !important;
                        min-height:280px !important;
                        flex:unset !important;
                    }
                    .team-heading-text { font-size:clamp(26px,5vw,42px) !important; margin-bottom:22px !important; }
                    .team-body-text    { font-size:15px !important; }
                }

                /* ── Mobile ≤600px ── */
                @media (max-width:600px) {
                    .team-section-inner {
                        padding:40px 5vw 52px !important;
                        gap:36px !important;
                    }
                    .team-right-box    { min-height:240px !important; }
                    .team-heading-text { font-size:clamp(22px,6.5vw,32px) !important; line-height:1.25 !important; margin-bottom:18px !important; }
                    .team-body-text    { font-size:14px !important; line-height:1.7 !important; margin-bottom:14px !important; }
                }

                /* ── Small ≤380px ── */
                @media (max-width:380px) {
                    .team-section-inner { padding:32px 4vw 44px !important; }
                    .team-heading-text  { font-size:21px !important; }
                    .team-body-text     { font-size:13px !important; }
                }
            `}</style>

            <div ref={sectionRef}>
                <Noise/>

                {secVisible && !stageGone && (
                    <div style={{
                        ...styles.wordStageWrap,
                        opacity:       stageDone ? 0 : 1,
                        transition:    "opacity .6s ease",
                        pointerEvents: "none",
                        zIndex:        300,
                    }}>
                        <WordStage onDone={handleDone}/>
                    </div>
                )}

                <TeamContent visible={stageDone} navbarHeight={navbarHeight}/>
            </div>
        </>
    );
}

/* ══ STYLES ══ */
const styles = {
    noise: {
        position:"fixed", inset:"-50%", width:"200%", height:"200%",
        backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        opacity:.04, pointerEvents:"none", zIndex:100,
    },
    wordStageWrap: {
        position:"fixed", inset:0, background:"#111009",
        display:"flex", alignItems:"center", justifyContent:"center",
    },
    wordStage: {
        position:"relative", width:"100%", height:"100%",
        display:"flex", alignItems:"center", justifyContent:"center",
    },
    bigWord: {
        position:"absolute",
        fontFamily:"Shrikhand, 'Playfair Display',Georgia,serif",
        fontStyle:"italic", fontWeight:700,
        fontSize:"clamp(28px,8vw,140px)",
        textAlign:"center", userSelect:"none",
        whiteSpace:"nowrap", padding:"0 5vw",
    },
    mainContent: { minHeight:"100vh", background:"#111009" },
    teamSection: {
        minHeight:"calc(100vh - 64px)",
        display:"flex", alignItems:"center",
        padding:"60px 7vw", gap:"6vw",
    },
    teamLeft:   { flex:"0 0 52%", maxWidth:640 },
    teamHeading: {
        fontFamily:"'Shrikhand', cursive",
        fontStyle:"italic", fontWeight:200,
        fontSize:"clamp(28px,4vw,42px)",
        lineHeight:1.2, color:"#e8dfc8", marginBottom:32,
    },
    teamBody: {
        fontSize:"clamp(14px,1.1vw,17px)", lineHeight:1.8,
        color:"#8a8070", marginBottom:18,
        fontFamily:"sans-serif",
    },
    teamRight: {
        flex:1, display:"flex", alignItems:"center", justifyContent:"center",
        position:"relative", minHeight:340,
    },
    diagramSvg: {
        position:"absolute", inset:0, width:"100%", height:"100%",
        pointerEvents:"none", overflow:"visible",
    },
    avatar: {
        position:"absolute", display:"flex",
        flexDirection:"column", alignItems:"center", gap:8,
    },
    avatarRing: {
        width:"clamp(70px,9vw,150px)", height:"clamp(70px,9vw,150px)",
        borderRadius:"50%", overflow:"hidden",
        border:"3px solid #2a2520", background:"#1a1a14",
        display:"flex", alignItems:"center", justifyContent:"center",
        position:"relative",
    },
    avatarOverlay: { position:"absolute", inset:0, borderRadius:"50%" },
    avatarName: {
        fontFamily:"'Playfair Display',Georgia,serif",
        fontSize:"clamp(11px,1.1vw,18px)",
        color:"#e8dfc8", fontStyle:"italic",
    },
    teamPill: {
        position:"absolute", left:"50%", top:"80%",
        transform:"translate(-50%,-50%)",
        background:"#c0392b", borderRadius:999,
        padding:"clamp(7px,1.2vw,18px) clamp(16px,3vw,48px)",
        fontFamily:"'Playfair Display',Georgia,serif",
        fontStyle:"italic", fontWeight:700,
        fontSize:"clamp(15px,2.8vw,42px)",
        color:"#e8dfc8", whiteSpace:"nowrap",
        boxShadow:"0 8px 40px rgba(192,57,43,.35)", zIndex:5,
    },
    marqueeSection: {
        borderTop:"1px solid #2a2520",
        padding:"20px 0", overflow:"hidden",
    },
    marqueeLabel: {
        textAlign:"center", fontSize:9, letterSpacing:".25em",
        color:"#4a4038", textTransform:"uppercase",
        marginBottom:14, fontFamily:"'Courier New',monospace",
    },
    marqueeTrack: {
        display:"flex", width:"max-content",
        animation:"marquee 22s linear infinite",
    },
    marqueeItem: {
        display:"flex", alignItems:"center", gap:20,
        padding:"0 40px", whiteSpace:"nowrap",
    },
    marqueeText: {
        fontFamily:"'Arial Black','Arial Bold',sans-serif",
        fontWeight:900, fontSize:"clamp(13px,2vw,26px)",
        letterSpacing:".06em", color:"#858080", textTransform:"uppercase",
    },
    marqueeDot: { color:"#c0392b", fontSize:18 },
};