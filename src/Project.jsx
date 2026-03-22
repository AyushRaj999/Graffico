import { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar";

/* ════════════════════════════════════════════
   PROJECT DATA — each has laptop + mobile demo
   screens that auto-scroll their content
════════════════════════════════════════════ */
const projects = [
  {
    id: 1,
    name: "Right Color",
    category: "Brand & Web",
    url: "rightcolor.it",
    tiltDir: -1,
    laptop: {
      bg: "#0d0b08",
      accent: "#c9a84c",
      screens: [
        // Screen 1 – hero
        <div key="rc1" style={{ height: "100%", background: "#0d0b08", padding: "18px 16px", fontFamily: "Georgia, serif" }}>
          <div style={{ fontSize: 7, color: "#555", letterSpacing: 2, marginBottom: 8 }}>RIGHTCOLOR.IT</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: "#e8dfc8", lineHeight: 1.15 }}>Right Color:<br /><em style={{ color: "#c9a84c", fontStyle: "italic" }}>Esalta il Tuo Stile.</em></div>
          <div style={{ width: 30, height: 2, background: "#c9a84c", margin: "10px 0" }} />
          <div style={{ fontSize: 8, color: "#666", lineHeight: 1.7 }}>Scopri il colore che ti rappresenta, scegli la tonalità perfetta, e trasforma il tuo stile.</div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <div style={{ background: "#c9a84c", borderRadius: 4, padding: "5px 12px", fontSize: 8, color: "#000", fontWeight: 700 }}>Contatta</div>
            <div style={{ border: "1px solid #c9a84c", borderRadius: 4, padding: "5px 12px", fontSize: 8, color: "#c9a84c" }}>Scopri i Colori</div>
          </div>
        </div>,
        // Screen 2 – features
        <div key="rc2" style={{ height: "100%", background: "#0d0b08", padding: "16px" }}>
          <div style={{ fontSize: 10, color: "#c9a84c", fontWeight: 700, marginBottom: 12 }}>I TRE PILASTRI</div>
          {["Marketing","Consulenza","Retail"].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, borderBottom: "1px solid #222", paddingBottom: 8 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#1a1608", border: "1px solid #c9a84c33", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: "#c9a84c", fontWeight: 700 }}>{`0${i+1}`}</div>
              <div style={{ fontSize: 9, color: "#e8dfc8", fontWeight: 700 }}>{t}</div>
            </div>
          ))}
        </div>,
      ],
    },
    mobile: {
      bg: "#0d0b08",
      screens: [
        <div key="rcm1" style={{ height: "100%", background: "#0d0b08", padding: "10px 8px", fontFamily: "Georgia, serif" }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: "#c9a84c", marginBottom: 6 }}>RG✦</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#e8dfc8", lineHeight: 1.25 }}>Right Color:<br /><em style={{ color: "#c9a84c" }}>Esalta il Tuo Stile.</em></div>
          <div style={{ fontSize: 7, color: "#555", marginTop: 6, lineHeight: 1.6 }}>L'eccellenza di un Brand Indipendente. Una scelta esclusiva che unisce performance superiore e la fierezza di una produzione 100% italiana.</div>
          <div style={{ display: "flex", gap: 5, marginTop: 10 }}>
            <div style={{ background: "#c9a84c", borderRadius: 3, padding: "4px 8px", fontSize: 7, color: "#000", fontWeight: 700 }}>Contatta</div>
            <div style={{ border: "1px solid #444", borderRadius: 3, padding: "4px 8px", fontSize: 7, color: "#888" }}>Scopri</div>
          </div>
        </div>,
        <div key="rcm2" style={{ height: "100%", background: "#111008", padding: "10px 8px", fontFamily: "Georgia, serif" }}>
          <div style={{ fontSize: 8, color: "#c9a84c", letterSpacing: 1, marginBottom: 6 }}>COLLECTIONS</div>
          {["Primavera","Estate","Autunno"].map((s, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid #222" }}>
              <span style={{ fontSize: 9, color: "#e8dfc8" }}>{s} 2026</span>
              <span style={{ fontSize: 7, color: "#c9a84c" }}>→</span>
            </div>
          ))}
        </div>,
      ],
    },
  },
  {
    id: 2,
    name: "Edilmonta",
    category: "Real Estate",
    url: "edilmonta.com",
    tiltDir: 1,
    laptop: {
      bg: "#f0f4f8",
      accent: "#2563eb",
      screens: [
        <div key="ed1" style={{ height: "100%", background: "#1a2535", fontFamily: "sans-serif", overflow: "hidden" }}>
          <div style={{ background: "#0d1a2e", padding: "8px 12px", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 18, height: 18, background: "#4a9eff", borderRadius: 3 }} />
            <span style={{ fontSize: 8, fontWeight: 700, color: "#fff", letterSpacing: 1.5 }}>EDILMONTA</span>
            {["ABOUT","SERVIZI","PORTFOLIO","CONTATTI"].map(n=>(
              <span key={n} style={{ fontSize: 6, color: "#888", marginLeft: 10 }}>{n}</span>
            ))}
          </div>
          <div style={{ height: 100, background: "linear-gradient(135deg,#0d2040 0%,#1a3560 50%,#0d2040 100%)", position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end", padding: "10px 14px" }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 19px,rgba(255,255,255,0.03) 19px,rgba(255,255,255,0.03) 20px)", opacity: 0.5 }} />
            <div style={{ fontSize: 9, color: "#4a9eff", letterSpacing: 2, marginBottom: 3 }}>COSTRUZIONI DI QUALITÀ</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: "#fff", lineHeight: 1.1 }}>EDILMONTA</div>
          </div>
          <div style={{ padding: "10px 14px", background: "#f8f9fa" }}>
            <div style={{ fontSize: 8, color: "#2563eb", fontWeight: 700, marginBottom: 4 }}>Resort 37 – Golf Club</div>
            <div style={{ fontSize: 7, color: "#555", lineHeight: 1.5 }}>Resort 57 rappresenta la struttura che offre un'esperienza esclusiva di alto livello.</div>
          </div>
        </div>,
        <div key="ed2" style={{ height: "100%", background: "#fff", fontFamily: "sans-serif", padding: "12px" }}>
          <div style={{ fontSize: 9, color: "#2563eb", fontWeight: 700, marginBottom: 8 }}>I NOSTRI SERVIZI</div>
          {["Restauro e Risparmio Energetico","General Contractor","Progettazione Edile","Ristrutturazioni"].map((s,i)=>(
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 0", borderBottom: "1px solid #f0f0f0" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#2563eb", flexShrink: 0 }} />
              <span style={{ fontSize: 7, color: "#333" }}>{s}</span>
            </div>
          ))}
        </div>,
      ],
    },
    mobile: {
      bg: "#fff",
      screens: [
        <div key="edm1" style={{ height: "100%", background: "#fff", fontFamily: "sans-serif" }}>
          <div style={{ background: "#0d1a2e", padding: "7px 10px", display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 12, height: 12, background: "#4a9eff", borderRadius: 2 }} />
            <span style={{ fontSize: 8, fontWeight: 700, color: "#fff" }}>EDILMONTA</span>
            <div style={{ marginLeft: "auto", width: 14, height: 10, display: "flex", flexDirection: "column", gap: 2 }}>
              {[0,1,2].map(i=><div key={i} style={{ height: 1.5, background: "#fff", borderRadius: 1 }} />)}
            </div>
          </div>
          <div style={{ height: 55, background: "linear-gradient(135deg,#1a3060,#2a5090)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 900, color: "#fff" }}>EDILMONTA</span>
          </div>
          <div style={{ padding: "8px" }}>
            <div style={{ fontSize: 7, fontWeight: 700, color: "#333", marginBottom: 5 }}>Restauro e Risparmio Energetico</div>
            <div style={{ fontSize: 6, color: "#666", lineHeight: 1.5, marginBottom: 6 }}>Specializzati in cappotti termici di nuova tecnologia e risanamento di facciate storiche.</div>
            <div style={{ fontSize: 7, fontWeight: 700, color: "#333", marginBottom: 3 }}>General Contractor</div>
            <div style={{ fontSize: 6, color: "#666", lineHeight: 1.5 }}>Un unico referente per un servizio chiavi in mano, dalla progettazione alla consegna finale.</div>
          </div>
        </div>,
        <div key="edm2" style={{ height: "100%", background: "#f8f9fa", fontFamily: "sans-serif", padding: "8px" }}>
          <div style={{ fontSize: 7, fontWeight: 700, color: "#2563eb", marginBottom: 6 }}>SCOPRI LE PROPRIETÀ</div>
          <div style={{ background: "#fff", borderRadius: 6, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: 6 }}>
            <div style={{ height: 35, background: "linear-gradient(135deg,#c8b898,#a89878)" }} />
            <div style={{ padding: "5px 7px" }}>
              <div style={{ fontSize: 7, fontWeight: 700, color: "#333" }}>Resort 37 – Golf Club</div>
              <div style={{ fontSize: 6, color: "#888" }}>Starting from €120/night</div>
            </div>
          </div>
        </div>,
      ],
    },
  },
  {
    id: 3,
    name: "ALMA Energia",
    category: "Green Tech",
    url: "almaenergia.it",
    tiltDir: -1,
    laptop: {
      bg: "#030c03",
      accent: "#22c55e",
      screens: [
        <div key="al1" style={{ height: "100%", background: "#030c03", fontFamily: "sans-serif", padding: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
            <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9 }}>⚡</div>
            <span style={{ fontSize: 9, fontWeight: 700, color: "#22c55e", letterSpacing: 2 }}>ALMA.</span>
            {["CHI SIAMO","PRODOTTI","VANTAGGI","CONTATTI"].map(n=><span key={n} style={{ fontSize: 6, color: "#333", marginLeft: 8 }}>{n}</span>)}
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", lineHeight: 1.1, marginBottom: 6 }}>Oltre la<br /><span style={{ color: "#22c55e" }}>Bolletta.</span></div>
          <div style={{ fontSize: 8, color: "#444", lineHeight: 1.6, marginBottom: 10 }}>In ALMA crediamo in un principio semplice: Le persone non vanno educate, vanno incentivate.</div>
          <div style={{ display: "flex", gap: 6 }}>
            <div style={{ background: "#22c55e", borderRadius: 4, padding: "5px 12px", fontSize: 7, color: "#000", fontWeight: 700 }}>Scopri di più</div>
          </div>
        </div>,
        <div key="al2" style={{ height: "100%", background: "#050e05", fontFamily: "sans-serif", padding: "14px" }}>
          <div style={{ fontSize: 8, color: "#22c55e", letterSpacing: 2, marginBottom: 10 }}>IL VALORE</div>
          <div style={{ position: "relative", height: 80, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8 }}>
            {[0,1,2].map(i=>(
              <div key={i} style={{ position: "absolute", width: 40+i*30, height: 40+i*30, borderRadius: "50%", border: `1px solid rgba(34,197,94,${0.4-i*0.12})` }} />
            ))}
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#22c55e", zIndex: 1 }} />
          </div>
          <div style={{ fontSize: 8, color: "#22c55e", fontWeight: 700 }}>LIVE ECOSYSTEM</div>
          <div style={{ fontSize: 7, color: "#444", marginTop: 4, lineHeight: 1.5 }}>Monitora in tempo reale il tuo impatto ambientale e consumi i tuoi bonus energia.</div>
        </div>,
      ],
    },
    mobile: {
      bg: "#030c03",
      screens: [
        <div key="alm1" style={{ height: "100%", background: "#030c03", fontFamily: "sans-serif", padding: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 8 }}>
            <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 7 }}>⚡</div>
            <span style={{ fontSize: 8, fontWeight: 700, color: "#22c55e" }}>ALMA.</span>
            <div style={{ marginLeft: "auto", display: "flex", flexDirection: "column", gap: 1.5 }}>
              {[0,1,2].map(i=><div key={i} style={{ height: 1.5, width: 14, background: "#333", borderRadius: 1 }} />)}
            </div>
          </div>
          <div style={{ fontSize: 16, fontWeight: 900, color: "#fff", lineHeight: 1.1, marginBottom: 4 }}>Oltre la<br /><span style={{ color: "#22c55e" }}>Bolletta.</span></div>
          <div style={{ fontSize: 6.5, color: "#444", lineHeight: 1.5, marginBottom: 8 }}>In ALMA crediamo in un principio semplice: Le persone non vanno educate, vanno incentivate. Il mercato dell'energia oggi è fatto di numeri e contratti freddi.</div>
          <div style={{ background: "#22c55e", borderRadius: 3, padding: "5px 10px", fontSize: 7, color: "#000", fontWeight: 700, display: "inline-block" }}>Scopri di più</div>
        </div>,
        <div key="alm2" style={{ height: "100%", background: "#050e05", fontFamily: "sans-serif", padding: "8px" }}>
          <div style={{ fontSize: 7, color: "#22c55e", letterSpacing: 1, marginBottom: 6 }}>LIVE ECOSYSTEM</div>
          <div style={{ fontSize: 7, color: "#888", marginBottom: 6, lineHeight: 1.5 }}>Monitora in tempo reale il tuo impatto ambientale e consumi i tuoi bonus energia.</div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
            <div style={{ position: "relative", width: 60, height: 60 }}>
              {[0,1,2].map(i=>(
                <div key={i} style={{ position: "absolute", top: i*10, left: i*10, right: i*10, bottom: i*10, borderRadius: "50%", border: `1px solid rgba(34,197,94,${0.5-i*0.15})` }} />
              ))}
            </div>
          </div>
          <div style={{ background: "#0a1f0a", borderRadius: 4, padding: "5px 8px" }}>
            <div style={{ fontSize: 6.5, color: "#22c55e", fontWeight: 700 }}>Bambuseti Italiani.</div>
            <div style={{ fontSize: 6, color: "#555", lineHeight: 1.4 }}>Ogni contratto crea foreste geo-localizzabili in Italia.</div>
          </div>
        </div>,
      ],
    },
  },
  {
    id: 4,
    name: "IMG Rettifica",
    category: "Industrial",
    url: "imgrettifica.com",
    tiltDir: 1,
    laptop: {
      bg: "#0a0a0a",
      accent: "#e02020",
      screens: [
        <div key="img1" style={{ height: "100%", background: "#0a0a0a", fontFamily: "sans-serif" }}>
          <div style={{ background: "#e02020", padding: "6px 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 8, fontWeight: 900, color: "#fff", letterSpacing: 1 }}>img rettifica</span>
            {["HOME","SERVIZI","TECNOLOGIE","CHI SIAMO","CONTATTI"].map(n=><span key={n} style={{ fontSize: 5.5, color: "rgba(255,255,255,0.8)", marginLeft: 8 }}>{n}</span>)}
          </div>
          <div style={{ padding: "14px", background: "#0a0a0a" }}>
            <div style={{ fontSize: 7, color: "#e02020", letterSpacing: 2, marginBottom: 5 }}>DAL 1978. RETTIFICA DI PRECISIONE.</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", lineHeight: 1.1 }}>PRECISIONE<br />UMANA<br /><span style={{ color: "#e02020" }}>POTENZA INDUSTRIALE</span></div>
          </div>
        </div>,
        <div key="img2" style={{ height: "100%", background: "#0f0f0f", fontFamily: "sans-serif", padding: "12px" }}>
          <div style={{ fontSize: 9, color: "#e02020", fontWeight: 700, marginBottom: 8 }}>40 ANNI DI ESPERIENZA</div>
          <div style={{ fontSize: 8, color: "#999", lineHeight: 1.6, marginBottom: 8 }}>Dal 1978 siamo punto di riferimento per la rettifica di precisione.</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
            {[["1978","Fondazione"],["100%","Qualità"],["40+","Anni"]].map(([n,l])=>(
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 11, fontWeight: 900, color: "#e02020" }}>{n}</div>
                <div style={{ fontSize: 6, color: "#555" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>,
      ],
    },
    mobile: {
      bg: "#0a0a0a",
      screens: [
        <div key="imgm1" style={{ height: "100%", background: "#0a0a0a", fontFamily: "sans-serif" }}>
          <div style={{ background: "#e02020", padding: "5px 8px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 8, fontWeight: 900, color: "#fff" }}>img rettifica</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {[0,1,2].map(i=><div key={i} style={{ height: 1.5, width: 14, background: "#fff", borderRadius: 1 }} />)}
            </div>
          </div>
          <div style={{ padding: "10px 8px" }}>
            <div style={{ fontSize: 7, color: "#e02020", letterSpacing: 1, marginBottom: 4 }}>DAL 1978. RETTIFICA DI PRECISIONE.</div>
            <div style={{ fontSize: 14, fontWeight: 900, color: "#fff", lineHeight: 1.15 }}>PRECISIONE UMANA<br /><span style={{ color: "#e02020" }}>POTENZA INDUSTRIALE</span></div>
            <div style={{ fontSize: 6.5, color: "#555", marginTop: 6, lineHeight: 1.5 }}>Siamo l'officina che da 40 anni garantisce la qualità dei particolari IMG Attachments.</div>
            <div style={{ marginTop: 8, background: "#e02020", borderRadius: 3, padding: "4px 8px", fontSize: 7, color: "#fff", display: "inline-block" }}>Parla con un tecnico →</div>
          </div>
        </div>,
        <div key="imgm2" style={{ height: "100%", background: "#111", fontFamily: "sans-serif", padding: "8px" }}>
          <div style={{ fontSize: 7, color: "#e02020", fontWeight: 700, marginBottom: 6 }}>I NOSTRI SERVIZI</div>
          {["Rettifica Cilindrica","Rettifica Piana","Rettifica Interna","Lavorazioni CNC"].map((s,i)=>(
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 0", borderBottom: "1px solid #1a1a1a" }}>
              <div style={{ width: 4, height: 4, background: "#e02020", borderRadius: "50%", flexShrink: 0 }} />
              <span style={{ fontSize: 7, color: "#ccc" }}>{s}</span>
            </div>
          ))}
        </div>,
      ],
    },
  },
  {
    id: 5,
    name: "Civico 8",
    category: "Hospitality",
    url: "civico8.netlify.app",
    tiltDir: -1,
    laptop: {
      bg: "#faf7f4",
      accent: "#d97706",
      screens: [
        <div key="cv1" style={{ height: "100%", background: "#faf7f4", fontFamily: "sans-serif" }}>
          <div style={{ background: "#fff", padding: "6px 12px", borderBottom: "1px solid #e8e0d8", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 8, fontWeight: 700, color: "#333" }}>CIVICO 8</span>
            {["CAMERE","SERVIZI","GALLERIA","CONTATTI"].map(n=><span key={n} style={{ fontSize: 6, color: "#888", marginLeft: 8 }}>{n}</span>)}
          </div>
          <div style={{ padding: "10px 14px" }}>
            <div style={{ fontSize: 7, color: "#888", letterSpacing: 1, marginBottom: 4 }}>DISCOVER OUR</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#333" }}>Rooms</div>
            <div style={{ width: 28, height: 2.5, background: "#d97706", margin: "6px 0 10px" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
              {[["#c8b090","Deluxe"],["#a09080","Superior"],["#b8a888","Suite"],["#d0c0a0","Economy"]].map(([c,n])=>(
                <div key={n} style={{ height: 38, background: c, borderRadius: 4, display: "flex", alignItems: "flex-end", padding: "4px 6px" }}>
                  <span style={{ fontSize: 6.5, color: "#fff", fontWeight: 700, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>{n}</span>
                </div>
              ))}
            </div>
          </div>
        </div>,
        <div key="cv2" style={{ height: "100%", background: "#f5f0eb", fontFamily: "sans-serif", padding: "12px 14px" }}>
          <div style={{ fontSize: 8, color: "#d97706", fontWeight: 700, marginBottom: 8 }}>MATRIMONIALE SUPERIOR</div>
          <div style={{ height: 55, background: "linear-gradient(135deg,#8a7a6a,#6a5a4a)", borderRadius: 4, marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
            <div style={{ fontSize: 7, color: "#555" }}>🛏 King Size</div>
            <div style={{ fontSize: 7, color: "#555" }}>🚿 En Suite</div>
          </div>
          <div style={{ fontSize: 11, fontWeight: 900, color: "#d97706" }}>Starting from <span>€120</span></div>
          <div style={{ fontSize: 6.5, color: "#888" }}>Per Night</div>
        </div>,
      ],
    },
    mobile: {
      bg: "#faf7f4",
      screens: [
        <div key="cvm1" style={{ height: "100%", background: "#fff", fontFamily: "sans-serif" }}>
          <div style={{ background: "#fff", padding: "6px 10px", borderBottom: "1px solid #eee", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: "#333" }}>CIVICO 8</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {[0,1,2].map(i=><div key={i} style={{ height: 1.5, width: 14, background: "#333", borderRadius: 1 }} />)}
            </div>
          </div>
          <div style={{ padding: "8px 10px" }}>
            <div style={{ fontSize: 6.5, color: "#888", marginBottom: 2 }}>DISCOVER OUR</div>
            <div style={{ fontSize: 14, fontWeight: 900, color: "#333" }}>Rooms</div>
            <div style={{ width: 18, height: 2, background: "#d97706", margin: "4px 0 8px" }} />
          </div>
          <div style={{ background: "#2a2a2a", margin: "0 8px", borderRadius: 6, overflow: "hidden" }}>
            <div style={{ height: 30, background: "linear-gradient(135deg,#5a4a3a,#3a2a1a)" }} />
            <div style={{ padding: "6px 8px" }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: "#fff" }}>Matrimoniale Superior</div>
              <div style={{ fontSize: 6, color: "#888", marginTop: 2 }}>Camera elegante con letto matrimoniale king size.</div>
              <div style={{ fontSize: 8, fontWeight: 700, color: "#d97706", marginTop: 4 }}>€120 / Night</div>
            </div>
          </div>
        </div>,
        <div key="cvm2" style={{ height: "100%", background: "#faf7f4", fontFamily: "sans-serif", padding: "8px" }}>
          <div style={{ fontSize: 7, color: "#d97706", fontWeight: 700, marginBottom: 6 }}>I NOSTRI SERVIZI</div>
          {["Colazione inclusa","WiFi gratuito","Parcheggio","Ristorante"].map((s,i)=>(
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 0", borderBottom: "1px solid #e8e0d8" }}>
              <span style={{ fontSize: 8 }}>✓</span>
              <span style={{ fontSize: 7, color: "#555" }}>{s}</span>
            </div>
          ))}
        </div>,
      ],
    },
  },
  {
    id: 6,
    name: "Naika Nails",
    category: "Beauty",
    url: "naika.it",
    tiltDir: 1,
    laptop: {
      bg: "#fdf8f5",
      accent: "#d4447a",
      screens: [
        <div key="nk1" style={{ height: "100%", background: "#fdf8f5", fontFamily: "Georgia, serif", padding: "12px 14px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 9, fontWeight: 700, fontStyle: "italic", color: "#333" }}>Naika Nails</span>
            {["HOME","CREAZIONI","GALLERIA","CONTATTI"].map(n=><span key={n} style={{ fontSize: 6, color: "#aaa", fontFamily: "sans-serif" }}>{n}</span>)}
          </div>
          <div style={{ fontSize: 18, fontStyle: "italic", fontWeight: 700, color: "#333", marginBottom: 4 }}>Le mie creazioni</div>
          <div style={{ fontSize: 7, color: "#999", fontStyle: "italic", marginBottom: 10 }}>"Ogni unghia è una piccola tela dove la creatività prende forma."</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 3 }}>
            {["#f0c0d0","#e0a0b8","#c87898","#f8d8e8","#d890b0","#e0b0c8"].map((c,i)=>(
              <div key={i} style={{ height: 30, background: c, borderRadius: 4 }} />
            ))}
          </div>
        </div>,
        <div key="nk2" style={{ height: "100%", background: "#fdf8f5", fontFamily: "sans-serif", padding: "10px 14px" }}>
          <div style={{ fontSize: 8, color: "#d4447a", fontWeight: 700, marginBottom: 6 }}>SCEGLI LA FORMA</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5, marginBottom: 8 }}>
            {["Ballerina","Stiletto","Mandorla","Ovale"].map(n=>(
              <div key={n} style={{ background: "#fff", border: "1px solid #f0e0e8", borderRadius: 4, padding: "5px 8px", textAlign: "center" }}>
                <div style={{ fontSize: 7, color: "#555" }}>{n}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 7, color: "#d4447a", fontWeight: 700, marginBottom: 5 }}>SELEZIONA IL COLORE</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
            {["#ffc0cb","#ffb0c0","#e02020","#800080","#2060e0","#f0c020","#20b050","#111","#fff"].map((c,i)=>(
              <div key={i} style={{ width: 14, height: 14, background: c, borderRadius: "50%", border: "1px solid #e0d0d8" }} />
            ))}
          </div>
        </div>,
      ],
    },
    mobile: {
      bg: "#fdf8f5",
      screens: [
        <div key="nkm1" style={{ height: "100%", background: "#fdf8f5", fontFamily: "Georgia, serif" }}>
          <div style={{ background: "#fff", padding: "6px 10px", borderBottom: "1px solid #f0e8e8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 9, fontStyle: "italic", fontWeight: 700, color: "#333" }}>Naika</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {[0,1,2].map(i=><div key={i} style={{ height: 1.5, width: 14, background: "#aaa", borderRadius: 1 }} />)}
            </div>
          </div>
          <div style={{ padding: "8px 10px" }}>
            <div style={{ fontSize: 12, fontStyle: "italic", fontWeight: 700, color: "#333", marginBottom: 3 }}>Le mie creazioni</div>
            <div style={{ fontSize: 6.5, color: "#999", fontStyle: "italic", marginBottom: 8 }}>"Ogni unghia è una piccola tela dove la creatività prende forma."</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
              {["#f0c0d0","#e0a0b8","#f8d8e8","#c87898"].map((c,i)=>(
                <div key={i} style={{ height: 24, background: c, borderRadius: 3 }} />
              ))}
            </div>
          </div>
        </div>,
        <div key="nkm2" style={{ height: "100%", background: "#fdf8f5", fontFamily: "sans-serif", padding: "8px 10px" }}>
          <div style={{ fontSize: 7, color: "#d4447a", fontWeight: 700, marginBottom: 5 }}>CREA LA TUA ANTEPRIMA</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3, marginBottom: 6 }}>
            {["Ballerina","Stiletto","Mandorla","Ovale"].map(n=>(
              <div key={n} style={{ background: "#fff", border: "1px solid #f0e0e8", borderRadius: 3, padding: "3px", textAlign: "center", fontSize: 6.5, color: "#555" }}>{n}</div>
            ))}
          </div>
          <div style={{ fontSize: 6.5, color: "#d4447a", marginBottom: 4 }}>Seleziona il colore principale</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
            {["#ffc0cb","#ffb0c0","#e02020","#800080","#2060e0","#f0c020","#20b050","#111"].map((c,i)=>(
              <div key={i} style={{ width: 11, height: 11, background: c, borderRadius: "50%", border: "1px solid #e0d0d8" }} />
            ))}
          </div>
        </div>,
      ],
    },
  },
];

/* ════════════════════════════════
   Animated screen inside device
════════════════════════════════ */
function AnimatedScreen({ screens, interval = 3000 }) {
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);
  useEffect(() => {
    if (screens.length < 2) return;
    const t = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setIdx(p => (p + 1) % screens.length);
        setFading(false);
      }, 400);
    }, interval);
    return () => clearInterval(t);
  }, [screens.length, interval]);
  return (
    <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative" }}>
      <div style={{ opacity: fading ? 0 : 1, transition: "opacity 0.4s ease", width: "100%", height: "100%" }}>
        {screens[idx]}
      </div>
    </div>
  );
}

/* ════════════════════════════════
   Laptop Mockup
════════════════════════════════ */
function LaptopMockup({ project, tiltY }) {
  return (
    <div style={{
      width: 320,
      flexShrink: 0,
      transform: `perspective(1200px) rotateY(${tiltY}deg) rotateX(3deg)`,
      transformStyle: "preserve-3d",
      filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.3))",
    }}>
      {/* Lid / Screen housing */}
      <div style={{
        background: "linear-gradient(180deg,#d0d0d0 0%,#b8b8b8 100%)",
        borderRadius: "12px 12px 0 0",
        padding: "3px 3px 0",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4), 0 2px 0 rgba(0,0,0,0.15)",
      }}>
        {/* Camera dot */}
        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#999", margin: "3px auto 2px", boxShadow: "inset 0 1px 2px rgba(0,0,0,0.4)" }} />
        {/* Screen bezel */}
        <div style={{ background: "#111", borderRadius: "8px 8px 0 0", padding: 4 }}>
          {/* Browser bar */}
          <div style={{ background: "#1e1e1e", borderRadius: "4px 4px 0 0", padding: "4px 8px", display: "flex", alignItems: "center", gap: 4 }}>
            {["#ff5f57","#ffbd2e","#28c840"].map((c,i)=><div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: c, boxShadow: `0 0 0 0.5px rgba(0,0,0,0.2)` }} />)}
            <div style={{ flex: 1, background: "#2d2d2d", borderRadius: 3, height: 11, marginLeft: 5, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 5, color: "#666" }}>{project.url}</span>
            </div>
          </div>
          {/* Screen content */}
          <div style={{ height: 180, background: project.laptop.bg, overflow: "hidden" }}>
            <AnimatedScreen screens={project.laptop.screens} interval={3200 + project.id * 400} />
          </div>
        </div>
      </div>
      {/* Hinge */}
      <div style={{ height: 4, background: "linear-gradient(180deg,#c0c0c0,#a8a8a8)", position: "relative" }}>
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", width: 50, height: "100%", background: "rgba(0,0,0,0.08)" }} />
      </div>
      {/* Base */}
      <div style={{
        height: 14,
        background: "linear-gradient(180deg,#c8c8c8 0%,#b0b0b0 60%,#a0a0a0 100%)",
        borderRadius: "0 0 10px 10px",
        boxShadow: "0 6px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3)",
        position: "relative",
      }}>
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 3, width: 40, height: 6, background: "rgba(0,0,0,0.06)", borderRadius: 3 }} />
      </div>
    </div>
  );
}

/* ════════════════════════════════
   Phone Mockup
════════════════════════════════ */
function PhoneMockup({ project, tiltY }) {
  return (
    <div style={{
      width: 95,
      flexShrink: 0,
      transform: `perspective(1200px) rotateY(${tiltY}deg) rotateX(1.5deg)`,
      filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.35))",
    }}>
      <div style={{
        background: "linear-gradient(160deg,#2a2a2a 0%,#1a1a1a 100%)",
        borderRadius: 22,
        padding: "12px 5px 16px",
        border: "1px solid #3a3a3a",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
      }}>
        {/* Dynamic island / notch */}
        <div style={{ width: 26, height: 7, background: "#111", borderRadius: 6, margin: "0 auto 5px", display: "flex", alignItems: "center", justifyContent: "center", gap: 3 }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#222", boxShadow: "inset 0 1px 2px rgba(0,0,0,0.5)" }} />
          <div style={{ width: 2.5, height: 2.5, borderRadius: "50%", background: "#2a2a2a" }} />
        </div>
        {/* Status bar */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "0 8px 3px", alignItems: "center" }}>
          <span style={{ fontSize: 5.5, color: project.mobile.bg === "#fdf8f5" || project.mobile.bg === "#fff" || project.mobile.bg === "#faf7f4" ? "#444" : "#ccc", fontFamily: "sans-serif", fontWeight: 700 }}>10:42</span>
          <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
            <div style={{ width: 5, height: 3.5, background: "#22c55e", borderRadius: 0.5 }} />
            <div style={{ width: 3.5, height: 2.5, background: "#4a9eff", borderRadius: 0.5 }} />
          </div>
        </div>
        {/* Screen */}
        <div style={{ background: project.mobile.bg, borderRadius: 12, height: 170, overflow: "hidden" }}>
          <AnimatedScreen screens={project.mobile.screens} interval={2800 + project.id * 350} />
        </div>
        {/* Home indicator */}
        <div style={{ width: 28, height: 3, background: "#3a3a3a", borderRadius: 2, margin: "8px auto 0" }} />
      </div>
    </div>
  );
}

/* ════════════════════════════════
   One project pair card
════════════════════════════════ */
function ProjectPair({ project }) {
  const isLeft = project.tiltDir === -1;
  return (
    <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", marginRight: 80 }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 0 }}>
        {isLeft ? (
          <>
            <LaptopMockup project={project} tiltY={-10} />
            <div style={{ marginLeft: -32, marginBottom: 18, zIndex: 2 }}>
              <PhoneMockup project={project} tiltY={8} />
            </div>
          </>
        ) : (
          <>
            <div style={{ marginRight: -32, marginBottom: 18, zIndex: 2 }}>
              <PhoneMockup project={project} tiltY={-8} />
            </div>
            <LaptopMockup project={project} tiltY={10} />
          </>
        )}
      </div>
      {/* Label */}
      <div style={{ marginTop: 20, textAlign: "center" }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 15, color: "#2a1a10" }}>{project.name}</div>
        <div style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 12, color: "#8a7060", letterSpacing: "0.06em" }}>{project.category}</div>
      </div>
    </div>
  );
}

/* ════════════════════════════════
   MAIN SECTION — scroll-driven horizontal
════════════════════════════════ */
export default function Project() {
  const sectionRef  = useRef(null);
  const trackRef    = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);

  const doubled = [...projects, ...projects];

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect   = section.getBoundingClientRect();
      const total  = section.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const pct = Math.max(0, Math.min(1, scrolled / total));
      setScrollPct(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxTranslate = track.scrollWidth / 2 - window.innerWidth + 120;
    track.style.transform = `translateX(-${scrollPct * maxTranslate}px)`;
  }, [scrollPct]);

  return (
    <>
        {/* <Navbar /> */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: auto; }
        body { background:#e8d5c0; }
      `}</style>

      {/* Tall section to drive scroll */}
      <div ref={sectionRef} style={{ height: "500vh", position: "relative" }}>

        {/* Sticky container */}
        <div style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          background: "linear-gradient(160deg,#ecdcc8 0%,#e0ccb8 40%,#dcc8b0 100%)",
        }}>

          {/* Grain */}
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            opacity: 0.04, pointerEvents: "none", zIndex: 0,
          }} />

          {/* Header */}
          <div style={{
            position: "absolute", top: 48, left: 0, right: 0,
            display: "flex", flexDirection: "column", alignItems: "center",
            zIndex: 10, pointerEvents: "none",
          }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(42,26,16,0.08)",
              border: "1px solid rgba(42,26,16,0.14)",
              borderRadius: 999, padding: "6px 18px", marginBottom: 14,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#c0392b" }} />
              <span style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 11, letterSpacing: "0.2em", color: "#5a4030", textTransform: "uppercase", fontWeight: 600 }}>
                Our Projects
              </span>
            </div>
            {/* <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700, fontStyle: "italic",
              fontSize: "clamp(36px,4.5vw,62px)",
              lineHeight: 1.1, color: "#1a1008", textAlign: "center",
            }}>
              Work that <span style={{ color: "#c0392b" }}>speaks</span><br />for itself.
            </h2> */}
          </div>

          {/* Left / Right fade masks */}
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 100, background: "linear-gradient(90deg,#e4cebc,transparent)", zIndex: 5, pointerEvents: "none" }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 100, background: "linear-gradient(270deg,#e4cebc,transparent)", zIndex: 5, pointerEvents: "none" }} />

          {/* Horizontal track */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: 80,
            transform: "translateY(-46%)",
            display: "flex",
            alignItems: "center",
            zIndex: 2,
            willChange: "transform",
            paddingBottom: 60,
          }}>
            <div ref={trackRef} style={{ display: "flex", alignItems: "flex-end", transition: "transform 0.05s linear", willChange: "transform" }}>
              {doubled.map((project, i) => (
                <ProjectPair key={`${project.id}-${i}`} project={project} />
              ))}
            </div>
          </div>

          {/* Scroll hint */}
          <div style={{
            position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
            opacity: scrollPct < 0.05 ? 1 : 0, transition: "opacity 0.5s", zIndex: 10,
          }}>
            <span style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 11, color: "#8a7060", letterSpacing: "0.12em", textTransform: "uppercase" }}>Scroll to explore</span>
            <div style={{ width: 1, height: 28, background: "rgba(90,64,48,0.3)", animation: "pulse-line 1.5s ease-in-out infinite" }} />
            <style>{`@keyframes pulse-line { 0%,100%{opacity:0.3;transform:scaleY(0.6)} 50%{opacity:1;transform:scaleY(1)} }`}</style>
          </div>

          {/* Progress bar */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: 2, background: "rgba(42,26,16,0.08)", zIndex: 10,
          }}>
            <div style={{ height: "100%", width: `${scrollPct * 100}%`, background: "#c0392b", transition: "width 0.05s linear" }} />
          </div>
        </div>
      </div>
    </>
  );
}