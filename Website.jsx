import { useState, useEffect, useRef } from "react";

/* ── TOKENS ─────────────────────────────────────────────────────────────── */
/* Light tokens — page theme */
const T = {
  bg: "#F5F8FF",
  bg2: "#FFFFFF",
  bg3: "#E8EDF5",
  card: "#FFFFFF",
  card2: "#F0F3FA",
  blue: "#0A3891",
  blue2: "#082d73",
  blueL: "rgba(10,56,145,.08)",
  blueBorder: "rgba(10,56,145,.2)",
  green: "#22C55E",
  waGreen: "#25D366",
  white: "#000000",
  text: "#111111",
  muted: "#444444",
  subtle: "#666666",
  border: "rgba(0,0,0,.09)",
  borderMd: "rgba(0,0,0,.16)",
};
const F = "'Inter', sans-serif";
const C = { maxWidth: 1320, margin: "0 auto", padding: "0 80px" };
const DARK = "#02060F"; // navbar + footer deep black-blue

/* ── GLOBAL STYLES ─────────────────────────────────────────────────────── */
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{scroll-behavior:smooth}
    body{background:${T.bg};color:${T.text};font-family:${F};-webkit-font-smoothing:antialiased;overflow-x:hidden}
    @keyframes heroIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
    .h0{animation:heroIn .75s cubic-bezier(.16,1,.3,1) .05s both}
    .h1{animation:heroIn .75s cubic-bezier(.16,1,.3,1) .2s both}
    .h2{animation:heroIn .75s cubic-bezier(.16,1,.3,1) .35s both}
    .h3{animation:heroIn .75s cubic-bezier(.16,1,.3,1) .5s both}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
    @keyframes fadeSlide{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}}
    .blink{animation:blink 2.2s ease-in-out infinite}
    @keyframes scanBeam{0%,100%{transform:translateY(0)}50%{transform:translateY(72px)}}
    @keyframes pulseRing{0%,100%{opacity:.6;r:18}50%{opacity:.2;r:26}}
    @keyframes tickDraw{from{stroke-dashoffset:30}to{stroke-dashoffset:0}}
    @keyframes popIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
    @keyframes slideRow{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:translateX(0)}}
    @keyframes msgBubble{from{opacity:0;transform:translateY(8px) scale(.95)}to{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes tickBlue{0%,60%{fill:#999}100%{fill:#53BDEB}}
    @keyframes hiwProgress{from{width:0}to{width:100%}}
    @keyframes blogSlideIn{from{opacity:0;transform:translateX(32px)}to{opacity:1;transform:translateX(0)}}
    @keyframes blogSlideBack{from{opacity:0;transform:translateX(-32px)}to{opacity:1;transform:translateX(0)}}
    .scan-beam{animation:scanBeam 2s ease-in-out infinite}
    .check-path{stroke-dasharray:30;animation:tickDraw .5s cubic-bezier(.16,1,.3,1) .7s both}
    .check-path2{stroke-dasharray:30;animation:tickDraw .5s cubic-bezier(.16,1,.3,1) 1.2s both}
    .check-path3{stroke-dasharray:30;animation:tickDraw .5s cubic-bezier(.16,1,.3,1) 1.7s both}
    .pop-in{animation:popIn .5s cubic-bezier(.16,1,.3,1) 1.8s both}
    .row-1{animation:slideRow .45s cubic-bezier(.16,1,.3,1) .2s both}
    .row-2{animation:slideRow .45s cubic-bezier(.16,1,.3,1) .45s both}
    .row-3{animation:slideRow .45s cubic-bezier(.16,1,.3,1) .7s both}
    .row-4{animation:slideRow .45s cubic-bezier(.16,1,.3,1) .95s both}
    .msg-1{animation:msgBubble .4s cubic-bezier(.16,1,.3,1) .3s both}
    .msg-2{animation:msgBubble .4s cubic-bezier(.16,1,.3,1) .9s both}
    .msg-3{animation:msgBubble .4s cubic-bezier(.16,1,.3,1) 1.5s both}
    .tick-blue{animation:tickBlue .6s 2s forwards}
    .btn-primary{display:inline-flex;align-items:center;gap:8px;background:${T.blue};color:#ffffff;padding:13px 28px;border-radius:8px;font-family:${F};font-size:15px;font-weight:600;border:none;cursor:pointer;text-decoration:none;white-space:nowrap;transition:all .2s;letter-spacing:-.01em}
    .btn-primary:hover{background:${T.blue2};transform:translateY(-1px);box-shadow:0 8px 24px rgba(59,123,255,.3)}
    .btn-ghost{display:inline-flex;align-items:center;gap:8px;background:rgba(11,27,48,.05);color:${T.text};padding:13px 26px;border-radius:8px;font-family:${F};font-size:15px;font-weight:500;border:1px solid ${T.border};cursor:pointer;text-decoration:none;white-space:nowrap;transition:all .2s}
    .btn-ghost:hover{background:rgba(11,27,48,.09);border-color:${T.borderMd};color:${T.white}}
    .card-hover{transition:transform .3s,border-color .3s,box-shadow .3s}
    .card-hover:hover{transform:translateY(-4px);border-color:${T.blueBorder} !important;box-shadow:0 12px 40px rgba(59,123,255,.08) !important}
    .nav-link{color:${T.muted};font-family:${F};font-size:14px;font-weight:500;text-decoration:none;transition:color .2s}
    .nav-link:hover{color:${T.white}}
    .tr-row{transition:background .12s}
    .tr-row:hover{background:${T.card2} !important}
    .dot-grid{background-image:radial-gradient(circle,rgba(59,123,255,.09) 1px,transparent 1px);background-size:30px 30px}
    ::-webkit-scrollbar{width:5px}
    ::-webkit-scrollbar-track{background:${T.bg3}}
    ::-webkit-scrollbar-thumb{background:${T.subtle};border-radius:3px}
  `}</style>
);

/* ── REVEAL ────────────────────────────────────────────────────────────── */
const R = ({ children, d = 0, style = {} }) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: .1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(24px)", transition: `opacity .7s ease ${d}ms,transform .7s ease ${d}ms`, ...style }}>{children}</div>;
};

/* ── LOGO ──────────────────────────────────────────────────────────────── */
const Logo = ({ height = 32 }) => (
  <img src="/logo.png" alt="Prodyt" style={{ height, width: "auto", display: "block", flexShrink: 0 }} />
);

/* ════════════════════════════════════════════════════════════════════════
   NAVBAR
════════════════════════════════════════════════════════════════════════ */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const resourcesRef = useRef(null);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  useEffect(() => {
    const h = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setProductsOpen(false);
      if (resourcesRef.current && !resourcesRef.current.contains(e.target)) setResourcesOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const dropMenuStyle = { position: "absolute", top: "calc(100% + 16px)", left: "50%", transform: "translateX(-50%)", background: "#111827", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, padding: 6, minWidth: 180, boxShadow: "0 16px 48px rgba(0,0,0,.4)", zIndex: 300 };
  const dropItemStyle = { display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 8, textDecoration: "none", color: "#ffffff", fontSize: 14, fontWeight: 500, transition: "background .15s" };

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 64, background: scrolled ? `${DARK}f7` : DARK, backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,.07)", boxShadow: "0 1px 32px rgba(5,12,32,.28)", transition: "background .3s" }}>
      <div style={{ ...C, height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Logo height={28} />

        {/* Nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {[["Features","#features"],["How It Works","#how-it-works"],["Pricing","#pricing"]].map(([l,h]) => (
            <a key={l} href={h} style={{ color: "#ffffff", fontFamily: F, fontSize: 14, fontWeight: 500, textDecoration: "none", transition: "opacity .2s" }} onMouseEnter={e => e.target.style.opacity = ".7"} onMouseLeave={e => e.target.style.opacity = "1"}>{l}</a>
          ))}
          {/* Products Dropdown */}
          <div ref={dropdownRef} style={{ position: "relative" }}>
            <button onClick={() => setProductsOpen(o => !o)} style={{ display: "flex", alignItems: "center", gap: 5, color: "#ffffff", fontFamily: F, fontSize: 14, fontWeight: 500, background: "none", border: "none", cursor: "pointer", padding: 0, opacity: productsOpen ? .7 : 1, transition: "opacity .2s" }}>
              Products
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transition: "transform .2s", transform: productsOpen ? "rotate(180deg)" : "rotate(0deg)" }}><path d="M2.5 4.5l3.5 3 3.5-3" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            {productsOpen && (
              <div style={dropMenuStyle}>
                <a href="#whatsapp" onClick={() => setProductsOpen(false)} style={dropItemStyle} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.07)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1C4.13 1 1 4.13 1 8c0 1.25.33 2.42.9 3.43L1 15l3.63-1.04A7 7 0 108 1z" fill="#25D366" /></svg>
                  WhatsApp
                </a>
                <a href="#crm" onClick={() => setProductsOpen(false)} style={dropItemStyle} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.07)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1.5" fill={T.blue} /><rect x="9" y="1" width="6" height="6" rx="1.5" fill={T.blue} opacity=".5" /><rect x="1" y="9" width="6" height="6" rx="1.5" fill={T.blue} opacity=".5" /><rect x="9" y="9" width="6" height="6" rx="1.5" fill={T.blue} opacity=".3" /></svg>
                  Full CRM
                </a>
              </div>
            )}
          </div>
          {/* Resources Dropdown */}
          <div ref={resourcesRef} style={{ position: "relative" }}>
            <button onClick={() => setResourcesOpen(o => !o)} style={{ display: "flex", alignItems: "center", gap: 5, color: "#ffffff", fontFamily: F, fontSize: 14, fontWeight: 500, background: "none", border: "none", cursor: "pointer", padding: 0, opacity: resourcesOpen ? .7 : 1, transition: "opacity .2s" }}>
              Resources
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transition: "transform .2s", transform: resourcesOpen ? "rotate(180deg)" : "rotate(0deg)" }}><path d="M2.5 4.5l3.5 3 3.5-3" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            {resourcesOpen && (
              <div style={dropMenuStyle}>
                <a href="#blog" onClick={() => setResourcesOpen(false)} style={dropItemStyle} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.07)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2.5" stroke="white" strokeWidth="1.3" opacity=".6"/><path d="M4.5 5.5h7M4.5 8h7M4.5 10.5h4.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity=".6"/></svg>
                  Blogs
                </a>
                <a href="/case-studies" onClick={(e) => { e.preventDefault(); setResourcesOpen(false); window.__navigateTo("case-studies"); }} style={dropItemStyle} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.07)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 13V6l5-4 5 4v7" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" opacity=".6"/><rect x="5.5" y="9" width="5" height="4" rx="1" stroke="white" strokeWidth="1.2" opacity=".6"/></svg>
                  Case Studies
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Right CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <a href="#" style={{ color: "#ffffff", fontFamily: F, fontSize: 14, fontWeight: 500, textDecoration: "none", padding: "9px 20px", borderRadius: 8, border: "1px solid rgba(255,255,255,.18)", transition: "all .2s" }} onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,.08)"; }} onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>Sign In</a>
          <a href="#" className="btn-primary" style={{ padding: "9px 20px", fontSize: 14 }}>Book a Demo</a>
        </div>
      </div>
    </nav>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   CRM MOCKUP — full app interface (interactive)
════════════════════════════════════════════════════════════════════════ */
const CRMMockup = () => {
  const [view, setView] = useState("customers");
  const [activeCamp, setActiveCamp] = useState(0);
  const campaigns = [
    { name: "Summer Flash Sale", sent: 8240, delivered: "98.4%", read: "68%", replied: "12.1%", status: "Live", sc: "#22C55E", msg: "🎉 Summer Sale! 40% off on AC models. Limited period only. Shop now →" },
    { name: "New Product Launch", sent: 6100, delivered: "97.8%", read: "71%", replied: "9.4%", status: "Done", sc: T.blue, msg: "🆕 Introducing the all-new Prodyt Air Series. Be the first to own it →" },
    { name: "Festive Offer", sent: 3800, delivered: "N/A", read: "N/A", replied: "N/A", status: "Draft", sc: T.muted, msg: "🪔 This Diwali, celebrate with exclusive deals just for you →" },
  ];
  const rows = [
    { name: "Rahul Singh", product: 'Samsung QLED 65"', city: "Delhi", time: "2 min ago", status: "Active", sc: "#22C55E", init: "RS", col: "#3B7BFF" },
    { name: "Priya Mehta", product: "Boat Airdopes 141", city: "Mumbai", time: "5 min ago", status: "Active", sc: "#22C55E", init: "PM", col: "#A78BFA" },
    { name: "Amit Kumar", product: "LG Split AC 1.5T", city: "Pune", time: "12 min ago", status: "Pending", sc: "#F59E0B", init: "AK", col: "#34D399" },
    { name: "Sneha Rathi", product: "Philips Air Fryer", city: "Bengaluru", time: "18 min ago", status: "Resolved", sc: "#6B8AB0", init: "SR", col: "#FB923C" },
    { name: "Vikram Patel", product: 'Samsung Fridge 340L', city: "Hyderabad", time: "31 min ago", status: "Active", sc: "#22C55E", init: "VP", col: "#60A5FA" },
    { name: "Anjali Sharma", product: "Whirlpool WM 7.5Kg", city: "Chennai", time: "44 min ago", status: "Escalated", sc: "#EF4444", init: "AS", col: "#F87171" },
    { name: "Rohan Gupta", product: "Havells Ceiling Fan", city: "Jaipur", time: "1 hr ago", status: "Active", sc: "#22C55E", init: "RG", col: "#A78BFA" },
    { name: "Meera Nair", product: "Godrej Refrigerator", city: "Kochi", time: "2 hrs ago", status: "Resolved", sc: "#6B8AB0", init: "MN", col: "#34D399" },
  ];
  const nav = [
    { icon: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="5" height="5" rx="1.2" fill="currentColor" /><rect x="8" y="1" width="5" height="5" rx="1.2" fill="currentColor" opacity=".5" /><rect x="1" y="8" width="5" height="5" rx="1.2" fill="currentColor" opacity=".5" /><rect x="8" y="8" width="5" height="5" rx="1.2" fill="currentColor" opacity=".3" /></svg>, label: "Dashboard", key: "dashboard" },
    { icon: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="5" cy="4" r="2.5" stroke="currentColor" strokeWidth="1.4" /><path d="M1 12c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><path d="M10 6.5l1.5 1.5L14 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>, label: "Customers", key: "customers" },
    { icon: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="3" width="12" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.4" /><path d="M4 7h6M4 9.5h3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".5" /></svg>, label: "Complaints", key: "complaints" },
    { icon: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1C3.69 1 1 3.69 1 7c0 .8.2 1.55.55 2.2L1 13l3.86-.98A6 6 0 107 1z" stroke="currentColor" strokeWidth="1.4" /></svg>, label: "Campaigns", key: "campaigns" },
    { icon: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="8" width="2.5" height="5" rx=".8" fill="currentColor" opacity=".4" /><rect x="5.5" y="5" width="2.5" height="8" rx=".8" fill="currentColor" opacity=".65" /><rect x="10" y="2" width="3" height="11" rx=".8" fill="currentColor" /></svg>, label: "Analytics", key: "analytics" },
  ];

  return (
    <div style={{ borderRadius: "16px 16px 0 0", border: `1px solid ${T.borderMd}`, borderBottom: "none", overflow: "hidden", fontFamily: F, boxShadow: "0 0 0 1px rgba(11,27,48,.05), 0 20px 80px rgba(11,27,48,.08)" }}>
      {/* Window chrome */}
      <div style={{ background: T.bg3, borderBottom: `1px solid ${T.border}`, padding: "12px 20px", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", gap: 6 }}>
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#EF4444" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#EAB308" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#22C55E" }} />
        </div>
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: T.bg3, borderRadius: 7, padding: "4px 14px", border: `1px solid ${T.border}` }}>
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="5.5" r="4.5" stroke={T.muted} strokeWidth="1.1" /><path d="M3.5 5.5h4M5.5 3.5v4" stroke={T.muted} strokeWidth="1" strokeLinecap="round" opacity=".5" /></svg>
            <span style={{ fontSize: 12, color: T.muted, letterSpacing: ".1px" }}>prodyt.app/customers</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {[1, 2, 3].map(i => <div key={i} style={{ width: 11, height: 11, borderRadius: "50%", background: T.subtle, opacity: .4 }} />)}
        </div>
      </div>

      {/* App body */}
      <div style={{ display: "flex", height: 520 }}>
        {/* Sidebar */}
        <div style={{ width: 220, background: T.bg3, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <div style={{ padding: "16px 16px 12px", borderBottom: `1px solid ${T.border}` }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <Logo height={28} />
            </div>
          </div>
          <div style={{ padding: "8px 0", flex: 1 }}>
            {nav.map((item, i) => {
              const isA = view === item.key || (item.key === "customers" && view === "customers") || (item.key === "campaigns" && view === "campaigns");
              const clickable = item.key === "customers" || item.key === "campaigns";
              return (
                <div key={i} onClick={() => clickable && setView(item.key)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", margin: "1px 8px", borderRadius: 8, background: isA ? "rgba(59,123,255,.12)" : "transparent", cursor: clickable ? "pointer" : "default", color: isA ? T.white : T.muted, transition: "all .15s" }}>
                  <span style={{ color: isA ? T.blue : T.muted, display: "flex", flexShrink: 0 }}>{item.icon}</span>
                  <span style={{ fontSize: 13, fontWeight: isA ? 600 : 400 }}>{item.label}</span>
                  {item.key === "customers" && view === "customers" && <div style={{ marginLeft: "auto", background: T.blueL, border: `1px solid ${T.blueBorder}`, borderRadius: 100, padding: "1px 8px" }}><span style={{ fontSize: 10, fontWeight: 700, color: T.blue }}>12.8K</span></div>}
                  {item.key === "campaigns" && view === "campaigns" && <div style={{ marginLeft: "auto", background: "rgba(37,211,102,.12)", border: "1px solid rgba(37,211,102,.25)", borderRadius: 100, padding: "1px 8px" }}><span style={{ fontSize: 10, fontWeight: 700, color: T.waGreen }}>3</span></div>}
                </div>
              );
            })}
          </div>
          {/* Sidebar stat widget */}
          <div style={{ margin: "0 12px 16px", padding: "14px", background: T.card, borderRadius: 10, border: `1px solid ${T.border}` }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: T.subtle, letterSpacing: "1.8px", textTransform: "uppercase", marginBottom: 12 }}>Today</div>
            {[{ l: "New Scans", v: "+84", c: T.green }, { l: "Resolved", v: "12", c: T.muted }, { l: "WA Sent", v: "420", c: T.blue }].map((s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: i < 2 ? 8 : 0 }}>
                <span style={{ fontSize: 12, color: T.muted }}>{s.l}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: s.c }}>{s.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: T.bg2 }}>
          {view === "customers" ? (<>
            {/* Toolbar */}
            <div style={{ padding: "14px 24px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 12, background: T.bg2 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: T.white, letterSpacing: "-.3px" }}>All Customers</span>
              <div style={{ background: T.blueL, border: `1px solid ${T.blueBorder}`, borderRadius: 100, padding: "2px 10px" }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: T.blue }}>12,840 total</span>
              </div>
              <div style={{ flex: 1 }} />
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: T.bg3, border: `1px solid ${T.border}`, borderRadius: 7, padding: "7px 12px", minWidth: 180 }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="5" cy="5" r="3.5" stroke={T.subtle} strokeWidth="1.3" /><path d="M8 8l2.5 2.5" stroke={T.subtle} strokeWidth="1.3" strokeLinecap="round" /></svg>
                <span style={{ fontSize: 12.5, color: T.subtle }}>Search customers...</span>
              </div>
              <div onClick={() => setView("campaigns")} style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(37,211,102,.12)", border: "1px solid rgba(37,211,102,.25)", borderRadius: 7, padding: "8px 14px", cursor: "pointer" }}>
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M6 1C3.24 1 1 3.24 1 6c0 .8.2 1.55.55 2.2L1 11l2.85-.58A5 5 0 106 1z" fill="#25D366" /></svg>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: T.waGreen }}>WA Message</span>
              </div>
            </div>
            {/* Table head */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 2.4fr 1.1fr 1.3fr 1.1fr 60px", padding: "8px 24px", borderBottom: `1px solid ${T.border}`, background: T.bg3 }}>
              {["Customer", "Product", "City", "Registered", "Status", "WA"].map((h, i) => (
                <span key={i} style={{ fontSize: 11, fontWeight: 600, color: T.subtle, letterSpacing: ".6px", textTransform: "uppercase" }}>{h}</span>
              ))}
            </div>
            {/* Rows */}
            <div style={{ overflow: "auto", flex: 1 }}>
              {rows.map((r, i) => (
                <div key={i} className="tr-row" style={{ display: "grid", gridTemplateColumns: "2fr 2.4fr 1.1fr 1.3fr 1.1fr 60px", padding: "11px 24px", borderBottom: `1px solid ${T.border}`, alignItems: "center", background: i % 2 === 0 ? "white" : T.bg3, cursor: "pointer" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: `${r.col}1E`, border: `1px solid ${r.col}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: r.col, flexShrink: 0 }}>{r.init}</div>
                    <span style={{ fontSize: 13, color: T.white, fontWeight: 500, letterSpacing: "-.1px" }}>{r.name}</span>
                  </div>
                  <span style={{ fontSize: 12.5, color: T.muted }}>{r.product}</span>
                  <span style={{ fontSize: 12.5, color: T.muted }}>{r.city}</span>
                  <span style={{ fontSize: 12, color: T.subtle }}>{r.time}</span>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: `${r.sc}15`, borderRadius: 100, padding: "3px 10px", width: "fit-content" }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: r.sc, flexShrink: 0 }} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: r.sc }}>{r.status}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div onClick={() => setView("campaigns")} style={{ width: 26, height: 26, borderRadius: 7, background: "rgba(37,211,102,.12)", border: "1px solid rgba(37,211,102,.2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1C3.24 1 1 3.24 1 6c0 .8.2 1.55.55 2.2L1 11l2.85-.58A5 5 0 106 1z" fill="#25D366" /></svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>) : (<>
            {/* Campaigns toolbar */}
            <div style={{ padding: "14px 24px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 12, background: T.bg2 }}>
              <button onClick={() => setView("customers")} style={{ background: "transparent", border: "none", color: T.muted, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13, padding: 0 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Back
              </button>
              <span style={{ fontSize: 16, fontWeight: 700, color: T.white, letterSpacing: "-.3px" }}>WA Messages</span>
              <div style={{ background: "rgba(37,211,102,.1)", border: "1px solid rgba(37,211,102,.2)", borderRadius: 100, padding: "2px 10px" }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: T.waGreen }}>3 campaigns</span>
              </div>
              <div style={{ flex: 1 }} />
              <div style={{ display: "flex", alignItems: "center", gap: 5, background: T.waGreen, borderRadius: 7, padding: "8px 14px", cursor: "pointer" }}>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: "white" }}>+ New Campaign</span>
              </div>
            </div>
            {/* Stats bar */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", borderBottom: `1px solid ${T.border}`, background: T.bg3 }}>
              {[["Total Sent", "19,140", T.white], ["Delivered", "98.2%", T.green], ["Read Rate", "68.4%", T.blue], ["Replied", "12.1%", "#A78BFA"]].map(([l, v, c], i) => (
                <div key={i} style={{ padding: "14px 24px", borderRight: i < 3 ? `1px solid ${T.border}` : "none", textAlign: "center" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: c, letterSpacing: "-.5px" }}>{v}</div>
                  <div style={{ fontSize: 11, color: T.subtle, marginTop: 3, letterSpacing: ".5px", textTransform: "uppercase" }}>{l}</div>
                </div>
              ))}
            </div>
            {/* Campaign list + detail */}
            <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
              <div style={{ width: 240, borderRight: `1px solid ${T.border}`, overflow: "auto", flexShrink: 0 }}>
                {campaigns.map((c, i) => (
                  <div key={i} onClick={() => setActiveCamp(i)} style={{ padding: "14px 18px", borderBottom: `1px solid ${T.border}`, cursor: "pointer", background: activeCamp === i ? T.card : "transparent", borderLeft: activeCamp === i ? `2px solid ${T.waGreen}` : "2px solid transparent" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: T.white }}>{c.name}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: c.sc, background: `${c.sc}18`, borderRadius: 100, padding: "2px 8px" }}>{c.status}</span>
                    </div>
                    <div style={{ fontSize: 12, color: T.muted }}>{c.sent.toLocaleString()} sent · {c.read} read</div>
                  </div>
                ))}
              </div>
              <div style={{ flex: 1, padding: "20px 24px", overflow: "auto" }}>
                {(() => {
                  const c = campaigns[activeCamp]; return (<>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                      <span style={{ fontSize: 16, fontWeight: 700, color: T.white }}>{c.name}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: c.sc, background: `${c.sc}18`, borderRadius: 100, padding: "3px 10px" }}>{c.status}</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 18 }}>
                      {[["Sent", c.sent.toLocaleString(), T.white], ["Delivered", c.delivered, T.green], ["Read", c.read, T.blue], ["Replied", c.replied, "#A78BFA"]].map(([l, v, col], j) => (
                        <div key={j} style={{ background: T.card, borderRadius: 10, padding: "12px 14px", border: `1px solid ${T.border}` }}>
                          <div style={{ fontSize: 18, fontWeight: 800, color: col }}>{v}</div>
                          <div style={{ fontSize: 11, color: T.subtle, marginTop: 3 }}>{l}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ background: T.card, borderRadius: 12, padding: "16px", border: `1px solid ${T.border}` }}>
                      <div style={{ fontSize: 11, color: T.subtle, marginBottom: 10, letterSpacing: ".5px", textTransform: "uppercase" }}>Message Preview</div>
                      <div style={{ background: "#DCF8C6", borderRadius: "12px 12px 2px 12px", padding: "10px 14px", display: "inline-block", maxWidth: "90%" }}>
                        <div style={{ fontSize: 13, color: "#111", lineHeight: 1.5 }}>{c.msg}</div>
                        <div style={{ fontSize: 10, color: "#888", marginTop: 4, textAlign: "right" }}>9:41 AM ✓✓</div>
                      </div>
                    </div>
                  </>);
                })()}
              </div>
            </div>
          </>)}
        </div>
      </div>
    </div>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   HERO — centered text + CRM mockup + parallax
════════════════════════════════════════════════════════════════════════ */
const Hero = () => {
  const bgRef = useRef(null);
  const mockupRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      if (bgRef.current) bgRef.current.style.transform = `translateY(${sy * 0.38}px)`;
      if (mockupRef.current) mockupRef.current.style.transform = `translateY(${-sy * 0.12}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section style={{ paddingTop: 138, paddingBottom: 0, overflow: "hidden", position: "relative", background: T.bg }}>
      {/* Parallax background layer */}
      <div ref={bgRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", willChange: "transform" }}>
        <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: .35 }} />
        <div style={{ position: "absolute", top: "5%", left: "50%", transform: "translateX(-50%)", width: 700, height: 500, background: `radial-gradient(ellipse at 50% 40%,rgba(59,123,255,.1) 0%,transparent 68%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "30%", left: "10%", width: 300, height: 300, background: `radial-gradient(circle,rgba(59,123,255,.06) 0%,transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "20%", right: "8%", width: 260, height: 260, background: `radial-gradient(circle,rgba(168,139,250,.05) 0%,transparent 70%)`, pointerEvents: "none" }} />
      </div>

      {/* Centered copy */}
      <div style={{ ...C, position: "relative", zIndex: 1, textAlign: "center", paddingBottom: 60 }}>
        <h1 className="h1" style={{ fontSize: 68, fontWeight: 800, letterSpacing: "-3.5px", lineHeight: 1.06, color: T.white, maxWidth: 780, margin: "0 auto 22px" }}>
          10x your revenue from <span style={{ color: T.blue }}>buyers you already have.</span>
        </h1>

        <p className="h2" style={{ fontSize: 18, color: T.muted, lineHeight: 1.7, maxWidth: 520, margin: "0 auto 36px", fontWeight: 400 }}>
          A single QR code on every product unlocks buyer identity at unboxing — powering your WhatsApp CRM, automating warranty support, and driving repeat revenue. All in one platform.
        </p>

        <div className="h3" style={{ display: "flex", justifyContent: "center", gap: 12 }}>
          <a href="#" className="btn-primary" style={{ fontSize: 15, padding: "13px 28px" }}>Get started free</a>
          <a href="#" className="btn-ghost" style={{ fontSize: 15, padding: "13px 26px" }}>Talk to sales</a>
        </div>

        {/* Social proof */}
        <div className="h3" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 36 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {[1, 2, 3, 4, 5].map(i => <svg key={i} width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1.5l1.3 3.2 3.5.5-2.5 2.4.6 3.4L6.5 9.4l-3 1.6.6-3.4L1.6 5.2l3.5-.5L6.5 1.5z" fill="#F59E0B" /></svg>)}
          </div>
          <span style={{ fontSize: 13, color: T.muted }}>Trusted by <span style={{ color: T.white, fontWeight: 600 }}>Gizmore</span></span>
        </div>
      </div>

      {/* CRM Mockup — parallax layer */}
      <div ref={mockupRef} style={{ ...C, position: "relative", zIndex: 1, willChange: "transform" }}>
        <CRMMockup />
      </div>

      {/* Fade to next section */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: `linear-gradient(to bottom,transparent,${T.bg2})`, pointerEvents: "none", zIndex: 2 }} />
    </section>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   VIDEO SECTION
════════════════════════════════════════════════════════════════════════ */
const VideoSection = () => {
  const [playing, setPlaying] = useState(false);
  return (
    <section style={{ padding: "96px 0", background: T.bg3, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 400, background: `radial-gradient(ellipse,rgba(59,123,255,.07) 0%,transparent 65%)`, pointerEvents: "none" }} />
      <div style={{ ...C, position: "relative", zIndex: 1 }}>
        <R style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: T.blue, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 14 }}>Product Overview</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: T.white, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 16 }}>Demo video in just 3 minutes.</h2>
          <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.7, maxWidth: 460, margin: "0 auto" }}>Watch how India's fastest-growing product brands use QR powered CRM to capture buyers, manage complaints, and run WhatsApp messages from one platform.</p>
        </R>
        <R>
          <div style={{ maxWidth: 860, margin: "0 auto", borderRadius: 20, overflow: "hidden", background: "white", border: `1px solid ${T.border}`, boxShadow: "0 8px 48px rgba(11,27,48,.1), 0 0 0 1px rgba(11,27,48,.04)", position: "relative" }}>
            <div style={{ paddingTop: "56.25%", position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(145deg,${T.bg3} 0%,#EBF0FC 60%,#F0F5FF 100%)` }}>
                <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 35% 45%,rgba(91,142,255,.1) 0%,transparent 55%)` }} />
                {/* Fake CRM UI left panel */}
                <div style={{ position: "absolute", top: "8%", left: "6%", width: "40%", height: "70%", borderRadius: 12, border: `1px solid ${T.border}`, background: "white", overflow: "hidden", boxShadow: "0 4px 20px rgba(11,27,48,.06)" }}>
                  <div style={{ height: 30, background: T.bg3, borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", padding: "0 12px", gap: 6 }}>
                    {["#EF4444", "#EAB308", "#22C55E"].map((c, i) => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: c }} />)}
                    <div style={{ flex: 1, height: 10, borderRadius: 3, background: T.border, marginLeft: 8 }} />
                  </div>
                  <div style={{ padding: "10px 12px" }}>
                    {[["RS", "Rahul Singh", "Samsung QLED", "Active", "#22C55E"], ["PM", "Priya Mehta", "Boat Airdopes", "Active", "#22C55E"], ["AK", "Amit Kumar", "LG Split AC", "Pending", "#F59E0B"], ["SR", "Sneha Rathi", "Philips Fryer", "Resolved", "#94AABF"]].map(([init, name, prod, status, sc], i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: `1px solid ${T.border}` }}>
                        <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${sc}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: sc, flexShrink: 0 }}>{init}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 9, fontWeight: 600, color: T.white, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
                          <div style={{ fontSize: 8, color: T.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{prod}</div>
                        </div>
                        <div style={{ fontSize: 8, fontWeight: 600, color: sc, background: `${sc}12`, borderRadius: 100, padding: "1px 6px", flexShrink: 0 }}>{status}</div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Fake WhatsApp right panel */}
                <div style={{ position: "absolute", top: "12%", right: "5%", width: "30%", height: "58%", borderRadius: 12, border: "1px solid rgba(37,211,102,.2)", background: "white", overflow: "hidden", boxShadow: "0 4px 20px rgba(37,211,102,.08)" }}>
                  <div style={{ height: 30, background: "#128C7E", display: "flex", alignItems: "center", padding: "0 10px", gap: 6 }}>
                    <div style={{ width: 16, height: 16, borderRadius: "50%", background: "rgba(255,255,255,.25)" }} />
                    <div style={{ fontSize: 9, fontWeight: 700, color: "white" }}>Prodyt Broadcast</div>
                  </div>
                  <div style={{ background: "#E5DDD5", flex: 1, padding: 8, display: "flex", flexDirection: "column", gap: 6, height: "calc(100% - 30px)" }}>
                    {["🎉 Summer Sale! 40% off →", "Your order is confirmed ✓", "Rate us & get ₹200 →"].map((msg, i) => (
                      <div key={i} style={{ background: "#DCF8C6", borderRadius: "8px 8px 2px 8px", padding: "5px 8px", fontSize: 8, color: "#111", maxWidth: "85%", alignSelf: "flex-end" }}>{msg}</div>
                    ))}
                  </div>
                </div>
                {/* Play button */}
                <div onClick={() => setPlaying(p => !p)} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 72, height: 72, borderRadius: "50%", background: playing ? T.blue : "white", border: `2px solid ${playing ? T.blue : T.border}`, backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all .3s", boxShadow: playing ? `0 0 32px rgba(91,142,255,.4)` : "0 4px 24px rgba(11,27,48,.12)" }}>
                  {playing
                    ? <div style={{ display: "flex", gap: 5 }}>{[0, 1].map(i => <div key={i} style={{ width: 4, height: 20, borderRadius: 2, background: "white" }} />)}</div>
                    : <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M7 4l14 7-14 7V4z" fill={T.blue} /></svg>
                  }
                </div>
                {/* Bottom bar */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "18px 20px 16px", background: `linear-gradient(to top,${T.bg3},transparent)` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: T.white, flex: 1 }}>{playing ? "Playing: Prodyt — Full Product Demo" : "Prodyt — Full Product Demo"}</span>
                    <span style={{ fontSize: 12, color: T.muted, background: "white", padding: "3px 8px", borderRadius: 5, border: `1px solid ${T.border}` }}>3:00</span>
                  </div>
                  <div style={{ marginTop: 10, height: 3, background: T.border, borderRadius: 2, position: "relative" }}>
                    <div style={{ height: "100%", background: T.blue, borderRadius: 2, width: playing ? "18%" : "0%", transition: "width .4s" }} />
                    <div style={{ position: "absolute", left: playing ? "18%" : "0%", top: "50%", transform: "translate(-50%,-50%)", width: 10, height: 10, borderRadius: "50%", background: T.blue, boxShadow: `0 0 8px ${T.blue}`, transition: "left .4s" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </R>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   LOGO BAR
════════════════════════════════════════════════════════════════════════ */

/* ════════════════════════════════════════════════════════════════════════
   FEATURES
════════════════════════════════════════════════════════════════════════ */
const FI = ({ children, color = T.blue }) => (
  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}18`, border: `1px solid ${color}2E`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
    {children}
  </div>
);
const FEATS = [
  { title: "You're shipping blind. No idea who's buying.", desc: "Prodyt captures every buyer's name, phone, and city at unboxing via QR scan. Your CRM fills itself.", icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="2" width="6" height="6" rx="1.2" stroke={T.blue} strokeWidth="1.5" /><rect x="3" y="3" width="4" height="4" rx=".5" fill={T.blue} opacity=".4" /><rect x="12" y="2" width="6" height="6" rx="1.2" stroke={T.blue} strokeWidth="1.5" /><rect x="13" y="3" width="4" height="4" rx=".5" fill={T.blue} opacity=".4" /><rect x="2" y="12" width="6" height="6" rx="1.2" stroke={T.blue} strokeWidth="1.5" /><rect x="3" y="13" width="4" height="4" rx=".5" fill={T.blue} opacity=".4" /><rect x="12" y="12" width="3" height="3" rx=".4" fill={T.blue} /><rect x="16" y="12" width="2" height="2" rx=".3" fill={T.blue} /><rect x="12" y="16" width="2" height="2" rx=".3" fill={T.blue} /><rect x="15" y="15" width="3" height="3" rx=".4" fill={T.blue} /></svg> },
  { title: "Complaints disappear. And so do your customers.", desc: "A post purchase QR lets buyers raise issues before they churn silently or write a damaging review.", icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="4" width="16" height="12" rx="3" stroke={T.blue} strokeWidth="1.5" /><path d="M6 10h8M6 13h5" stroke={T.blue} strokeWidth="1.3" strokeLinecap="round" opacity=".5" /><path d="M2.5 14l-1.5 3 3-1" fill={T.blue} opacity=".4" /></svg> },
  { title: "You can't send WhatsApp messages to strangers", desc: "Verified buyers already in your CRM are reachable on WhatsApp from day one. No list building needed.", color: "#25D366", icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2C5.58 2 2 5.58 2 10c0 1.42.37 2.75 1.02 3.91L2 18l4.22-1.08A8 8 0 1010 2z" stroke="#25D366" strokeWidth="1.5" /><circle cx="7.5" cy="10" r="1" fill="#25D366" /><circle cx="10" cy="10" r="1" fill="#25D366" /><circle cx="12.5" cy="10" r="1" fill="#25D366" /></svg> },
  { title: "Retailers own your buyer data. You should.", desc: "Prodyt gives you a first party buyer database, fully yours, searchable, and never shared with the distribution channel.", icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="6" r="3.5" stroke={T.blue} strokeWidth="1.5" /><path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={T.blue} strokeWidth="1.5" strokeLinecap="round" /><path d="M14 8.5l1.5 1.5 2.5-3" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg> },
  { title: "No feedback loop means no quality control", desc: "Post purchase QR feedback flows in automatically, segmented by SKU, city, and production batch.", icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2.5l2 4 4.5.6-3.3 3.1.8 4.4L10 12.4 6 14.6l.8-4.4L3.5 7.1l4.5-.6L10 2.5z" stroke={T.blue} strokeWidth="1.5" strokeLinejoin="round" /></svg> },
  { title: "Every product roadmap decision is a guess", desc: "Real-time dashboards surface purchase trends, complaint heatmaps, and WhatsApp message ROI in one view.", icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="11" width="3" height="6" rx="1" fill={T.blue} opacity=".35" /><rect x="7" y="7" width="3" height="10" rx="1" fill={T.blue} opacity=".6" /><rect x="12" y="3" width="4" height="14" rx="1" fill={T.blue} /><path d="M2 5l5 4 3.5-3.5 5 4" stroke={T.blue} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg> },
];
const Features = () => {
  const bgRef = useRef(null);
  useEffect(() => {
    const h = () => { if (bgRef.current) bgRef.current.style.transform = `translateY(${(window.scrollY - bgRef.current.parentElement.offsetTop) * 0.18}px)`; };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <section id="features" style={{ padding: "96px 0", background: T.bg2, position: "relative", overflow: "hidden" }}>
      <div ref={bgRef} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 600, background: `radial-gradient(ellipse,rgba(59,123,255,.06) 0%,transparent 65%)`, pointerEvents: "none", willChange: "transform" }} />
      <div style={{ ...C, position: "relative", zIndex: 1 }}>
        <R style={{ marginBottom: 56, textAlign: "center" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: T.blue, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 14 }}>Why Prodyt Exists</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: T.white, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 16, maxWidth: 640, margin: "0 auto 16px" }}>Six problems every product brand ignores. Until it's too late.</h2>
          <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.7, maxWidth: 480, margin: "0 auto" }}>Prodyt fixes all six from day one. No setup fees, no IT team, no consulting required.</p>
        </R>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginTop: 40 }}>
          {FEATS.map((f, i) => (
            <R key={i} d={i * 60} style={{ height: "100%" }}>
              <div className="card-hover" style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 18, padding: "28px 24px", height: "100%", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -24, right: -24, width: 88, height: 88, background: f.color || T.blue, borderRadius: "50%", opacity: .04, filter: "blur(18px)", pointerEvents: "none" }} />
                <FI color={f.color || T.blue}>{f.icon}</FI>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: T.white, marginBottom: 10, letterSpacing: "-.3px" }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: T.muted, lineHeight: 1.72 }}>{f.desc}</p>
              </div>
            </R>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   HOW IT WORKS — alternating step layout
════════════════════════════════════════════════════════════════════════ */
const HIW_STEPS = [
  {
    num: "01", title: "Print a QR code on your product",
    desc: "One unique QR per SKU on the box or warranty card. No app, no hardware.",
    points: ["Works on packaging, manuals & warranty cards", "Unique per SKU and production batch", "No app download required for buyers"],
    color: "#5B8EFF",
    visual: (
      <svg viewBox="0 0 360 240" fill="none" style={{ width: "100%", height: "auto" }}>
        <defs>
          <linearGradient id="hg1a" x1="0" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse"><stop stopColor="#E8EFFE" /><stop offset="1" stopColor="#F5F8FF" /></linearGradient>
          <linearGradient id="hph1" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#2A2D40" /><stop offset="1" stopColor="#1A1C2C" /></linearGradient>
          <filter id="hf1" x="-50%" y="-30%" width="200%" height="160%">
            <feDropShadow dx="0" dy="20" stdDeviation="28" floodColor="#3B5BDB" floodOpacity=".22" />
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#5B8EFF" floodOpacity=".14" />
          </filter>
          <filter id="hglow1"><feGaussianBlur stdDeviation="3.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <clipPath id="hclip1"><rect x="124" y="30" width="112" height="182" rx="15" /></clipPath>
        </defs>
        <rect width="360" height="240" fill="url(#hg1a)" />
        {/* Ambient glow */}
        <ellipse cx="180" cy="200" rx="90" ry="30" fill="rgba(91,142,255,.1)" filter="url(#hglow1)" />
        {/* Phone chassis */}
        <rect x="116" y="12" width="128" height="216" rx="26" fill="url(#hph1)" filter="url(#hf1)" />
        {/* Phone edge highlight */}
        <rect x="117" y="13" width="126" height="214" rx="25" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="1" />
        {/* Screen inset */}
        <rect x="124" y="30" width="112" height="182" rx="15" fill="#EBF0FC" />
        {/* Status bar */}
        <rect x="130" y="36" width="28" height="4" rx="2" fill="rgba(91,142,255,.25)" />
        <rect x="220" y="36" width="10" height="4" rx="2" fill="rgba(91,142,255,.2)" />
        <rect x="233" y="36" width="6" height="4" rx="2" fill="rgba(91,142,255,.2)" />
        {/* Camera pill */}
        <rect x="163" y="17" width="34" height="8" rx="4" fill="#0E1020" />
        {/* Viewfinder zone */}
        <rect x="134" y="52" width="92" height="104" rx="8" fill="rgba(255,255,255,.5)" clipPath="url(#hclip1)" />
        {/* Corner brackets */}
        <path d="M150 66 h-12 v12" stroke="#5B8EFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M210 66 h12 v12" stroke="#5B8EFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M150 142 h-12 v-12" stroke="#5B8EFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M210 142 h12 v-12" stroke="#5B8EFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* QR — top-left finder */}
        <rect x="155" y="76" width="20" height="20" rx="3" fill="none" stroke="#5B8EFF" strokeWidth="1.5" opacity=".75" />
        <rect x="158" y="79" width="14" height="14" rx="2" fill="rgba(91,142,255,.15)" />
        <rect x="161" y="82" width="8" height="8" rx="1.2" fill="#5B8EFF" opacity=".85" />
        {/* QR — top-right finder */}
        <rect x="185" y="76" width="20" height="20" rx="3" fill="none" stroke="#5B8EFF" strokeWidth="1.5" opacity=".75" />
        <rect x="188" y="79" width="14" height="14" rx="2" fill="rgba(91,142,255,.15)" />
        <rect x="191" y="82" width="8" height="8" rx="1.2" fill="#5B8EFF" opacity=".85" />
        {/* QR — bottom-left finder */}
        <rect x="155" y="110" width="20" height="20" rx="3" fill="none" stroke="#5B8EFF" strokeWidth="1.5" opacity=".75" />
        <rect x="158" y="113" width="14" height="14" rx="2" fill="rgba(91,142,255,.15)" />
        <rect x="161" y="116" width="8" height="8" rx="1.2" fill="#5B8EFF" opacity=".85" />
        {/* QR data cells */}
        {[[186, 110], [191, 110], [196, 110], [186, 115], [196, 115], [191, 120], [186, 125], [196, 125]].map(([cx, cy], i) => (
          <rect key={i} x={cx} y={cy} width="4" height="4" rx=".8" fill="#5B8EFF" opacity={.3 + i * .04} />
        ))}
        {/* Animated scan line */}
        <rect x="136" y="104" width="88" height="2.5" rx="1.2" fill="#5B8EFF" opacity=".8" filter="url(#hglow1)">
          <animateMotion dur="2s" repeatCount="indefinite" path="M0,-40 L0,40 L0,-40" />
        </rect>
        {/* Success circle + check */}
        <circle cx="180" cy="172" r="9" fill="rgba(91,142,255,.12)" stroke="#5B8EFF" strokeWidth="1.5">
          <animate attributeName="r" values="7;12;7" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values=".9;.1;.9" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="180" cy="172" r="5" fill="#5B8EFF" />
        <path d="M177 172l2 2.5 4-4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Home bar */}
        <rect x="158" y="220" width="44" height="3" rx="1.5" fill="rgba(255,255,255,.14)" />
      </svg>
    ),
  },
  {
    num: "02", title: "Buyer scans and registers in seconds",
    desc: "Buyer scans with their camera and registers in under 30 seconds. No app download needed.",
    points: ["Native camera scan. Zero friction.", "Captures name, phone number & city", "Instant verified entry into your CRM"],
    color: "#5B8EFF",
    visual: (
      <svg viewBox="0 0 360 240" fill="none" style={{ width: "100%", height: "auto" }}>
        <defs>
          <linearGradient id="hg2a" x1="0" y1="0" x2="360" y2="240" gradientUnits="userSpaceOnUse"><stop stopColor="#EEF3FF" /><stop offset="1" stopColor="#F5F8FF" /></linearGradient>
          <filter id="hf2"><feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#5B8EFF" floodOpacity=".09" /></filter>
        </defs>
        <rect width="360" height="240" fill="url(#hg2a)" />
        {/* Form card — centered, no phone */}
        <rect x="60" y="20" width="240" height="200" rx="18" fill="white" filter="url(#hf2)" stroke="rgba(91,142,255,.12)" strokeWidth="1.5" />
        {/* Header accent */}
        <rect x="60" y="20" width="240" height="5" rx="3" fill="#5B8EFF" />
        {/* Avatar circle */}
        <circle cx="180" cy="56" r="18" fill="rgba(91,142,255,.1)" stroke="rgba(91,142,255,.2)" strokeWidth="1.5" />
        <path d="M172 56c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#5B8EFF" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <circle cx="180" cy="52" r="4" fill="#5B8EFF" opacity=".6" />
        {/* Field rows — animated in */}
        {[
          ["#5B8EFF", 148, 115],
          ["#3D7BFF", 130, 138],
          ["#7BA7FF", 80, 160],
        ].map(([c, w, barY], i) => (
          <g key={i}>
            {/* Field box */}
            <rect x="84" y={barY - 22} width="192" height="34" rx="10" fill="white" stroke="rgba(91,142,255,.2)" strokeWidth="1.2" />
            {/* Dot label accent */}
            <circle cx="96" cy={barY - 5} r="3.5" fill={c} opacity=".45" />
            {/* Track */}
            <rect x="107" y={barY - 9} width="148" height="9" rx="4" fill="rgba(91,142,255,.06)" />
            {/* Filled value */}
            <rect x="107" y={barY - 9} width={w} height="9" rx="4" fill={c} opacity=".5">
              <animate attributeName="width" from="0" to={w} dur=".55s" begin={`${i * 0.28}s`} fill="freeze" />
            </rect>
            {/* Cursor blink on last field */}
            {i === 2 && <rect x={107 + w + 2} y={barY - 9} width="1.5" height="9" rx=".7" fill={c} opacity=".8">
              <animate attributeName="opacity" values="1;0;1" dur=".9s" repeatCount="indefinite" />
            </rect>}
            {/* Check */}
            <circle cx="264" cy={barY - 5} r="7" fill="rgba(91,142,255,.12)" opacity="0">
              <animate attributeName="opacity" from="0" to="1" begin={`${0.45 + i * 0.28}s`} dur=".25s" fill="freeze" />
            </circle>
            <path d={`M261 ${barY - 5}l2 2 4-4`} stroke="#5B8EFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0">
              <animate attributeName="opacity" from="0" to="1" begin={`${0.45 + i * 0.28}s`} dur=".25s" fill="freeze" />
            </path>
          </g>
        ))}
      </svg>
    ),
  },
  {
    num: "03", title: "A verified buyer profile lands in your CRM",
    desc: "Name, phone, city, and purchase date auto-built in your CRM the moment they scan.",
    points: ["Profile created the instant they scan", "Searchable, filterable & exportable", "Linked to product, warranty & complaint history"],
    color: "#5B8EFF",
    visual: (
      <svg viewBox="0 0 360 240" fill="none" style={{ width: "100%", height: "auto" }}>
        <defs>
          <linearGradient id="hg3a" x1="0" y1="0" x2="360" y2="240" gradientUnits="userSpaceOnUse"><stop stopColor="#EEF3FF" /><stop offset="1" stopColor="#F5F8FF" /></linearGradient>
          <filter id="hf3"><feDropShadow dx="0" dy="4" stdDeviation="10" floodColor="#5B8EFF" floodOpacity=".07" /></filter>
        </defs>
        <rect width="360" height="240" fill="url(#hg3a)" />
        {/* CRM table card */}
        <rect x="28" y="28" width="304" height="184" rx="16" fill="white" filter="url(#hf3)" stroke="rgba(91,142,255,.1)" strokeWidth="1.5" />
        {/* Header row */}
        <rect x="28" y="28" width="304" height="32" rx="16" fill="#5B8EFF" />
        <rect x="28" y="44" width="304" height="16" fill="#5B8EFF" />
        {/* Column header dots */}
        {[60, 130, 210, 280].map((x, i) => (
          <rect key={i} x={x} y="38" width={i === 0 ? 44 : i === 1 ? 52 : i === 2 ? 44 : 36} height="6" rx="3" fill="rgba(255,255,255,.35)" />
        ))}
        {/* Table rows — 4 customers */}
        {[
          ["#5B8EFF", "#EEF3FF", 82],
          ["#7BA7FF", "#F0F4FF", 114],
          ["#3D7BFF", "#E8EFFE", 146],
          ["#93B8FF", "#F5F8FF", 178],
        ].map(([ac, bg, y], i) => (
          <g key={i} className={`row-${i + 1}`}>
            <rect x="36" y={y} width="288" height="26" rx="8" fill={i === 0 ? "rgba(91,142,255,.06)" : "transparent"} />
            {/* Avatar */}
            <circle cx="58" cy={y + 13} r="9" fill={bg} stroke={ac} strokeWidth="1.2" />
            <circle cx="58" cy={y + 11} r="3.5" fill={ac} opacity=".5" />
            <path d="M51 23" stroke={ac} />
            {/* Name bar */}
            <rect x="76" y={y + 7} width={[64, 52, 70, 44][i]} height="6" rx="3" fill={ac} opacity=".5" />
            {/* Product bar */}
            <rect x="148" y={y + 7} width={[80, 70, 88, 60][i]} height="6" rx="3" fill={ac} opacity=".25" />
            {/* City bar */}
            <rect x="246" y={y + 7} width={[32, 40, 28, 36][i]} height="6" rx="3" fill={ac} opacity=".2" />
            {/* Status pill */}
            <rect x="296" y={y + 5} width="24" height="10" rx="5" fill={i === 0 || i === 2 ? "rgba(34,197,94,.12)" : i === 3 ? "rgba(91,142,255,.1)" : "rgba(245,158,11,.1)"} />
            <circle cx="303" cy={y + 10} r="2.5" fill={i === 0 || i === 2 ? "#22C55E" : i === 3 ? "#5B8EFF" : "#F59E0B"} />
          </g>
        ))}
        {/* New row flash — glows in */}
        <rect x="36" y="82" width="288" height="26" rx="8" fill="rgba(91,142,255,.0)">
          <animate attributeName="fill" values="rgba(91,142,255,.18);rgba(91,142,255,.04);rgba(91,142,255,.08)" dur="2s" repeatCount="indefinite" />
        </rect>
        {/* Live indicator */}
        <circle cx="316" cy="44" r="5" fill="rgba(34,197,94,.0)">
          <animate attributeName="fill" values="rgba(34,197,94,.9);rgba(34,197,94,.3);rgba(34,197,94,.9)" dur="1.6s" repeatCount="indefinite" />
        </circle>
      </svg>
    ),
  },
  {
    num: "04", title: "Reach them on WhatsApp. 68% will read it.",
    desc: "Broadcast to verified buyers on WhatsApp. No cold lists, no blocked numbers, no fees.",
    points: ["Bulk WhatsApp to verified buyers only", "Your business number is never blocked", "₹0 per message. Zero marketing markup."],
    color: "#25D366",
    visual: (
      <svg viewBox="0 0 360 240" fill="none" style={{ width: "100%", height: "auto" }}>
        <defs>
          <linearGradient id="hg4a" x1="0" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse"><stop stopColor="#E6F9EE" /><stop offset="1" stopColor="#F2FFF7" /></linearGradient>
          <linearGradient id="hph4" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#1E2836" /><stop offset="1" stopColor="#111820" /></linearGradient>
          <filter id="hf4" x="-50%" y="-30%" width="200%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="26" floodColor="#0A7A4A" floodOpacity=".2" />
            <feDropShadow dx="0" dy="5" stdDeviation="7" floodColor="#25D366" floodOpacity=".15" />
          </filter>
          <filter id="hglow4"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <clipPath id="hclip4"><rect x="122" y="28" width="116" height="186" rx="14" /></clipPath>
        </defs>
        <rect width="360" height="240" fill="url(#hg4a)" />
        {/* Ambient glow */}
        <ellipse cx="180" cy="205" rx="95" ry="28" fill="rgba(37,211,102,.1)" filter="url(#hglow4)" />
        {/* Phone chassis */}
        <rect x="114" y="10" width="132" height="220" rx="28" fill="url(#hph4)" filter="url(#hf4)" />
        <rect x="115" y="11" width="130" height="218" rx="27" fill="none" stroke="rgba(255,255,255,.09)" strokeWidth="1" />
        {/* Screen */}
        <rect x="122" y="28" width="116" height="186" rx="14" fill="#E5DDD5" />
        {/* WA header */}
        <rect x="122" y="28" width="116" height="40" rx="12" fill="#075E54" />
        <rect x="122" y="52" width="116" height="16" fill="#075E54" />
        {/* Back arrow */}
        <path d="M132 48 l-5 5 5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity=".8" />
        {/* Contact avatar */}
        <circle cx="146" cy="48" r="10" fill="#128C7E" stroke="rgba(255,255,255,.2)" strokeWidth="1" />
        <path d="M146 41c-3.3 0-6 2.7-6 6 0 .8.17 1.5.47 2.15L140 53l4.1-.85A6 6 0 10146 41z" fill="rgba(255,255,255,.5)" />
        {/* Contact name bar */}
        <rect x="160" y="44" width="40" height="6" rx="3" fill="rgba(255,255,255,.55)" />
        <rect x="160" y="53" width="28" height="4" rx="2" fill="rgba(255,255,255,.3)" />
        {/* Chat bubbles — animate in */}
        {/* Bubble 1 (received) */}
        <g opacity="0">
          <animate attributeName="opacity" from="0" to="1" begin=".3s" dur=".35s" fill="freeze" />
          <rect x="128" y="76" width="84" height="36" rx="10" fill="white" />
          <rect x="134" y="83" width="64" height="7" rx="3.5" fill="rgba(7,94,84,.35)" />
          <rect x="134" y="95" width="44" height="6" rx="3" fill="rgba(7,94,84,.18)" />
          <rect x="198" y="107" width="10" height="4" rx="2" fill="rgba(7,94,84,.2)" />
        </g>
        {/* Bubble 2 (received) */}
        <g opacity="0">
          <animate attributeName="opacity" from="0" to="1" begin=".9s" dur=".35s" fill="freeze" />
          <rect x="128" y="120" width="70" height="28" rx="10" fill="white" />
          <rect x="134" y="127" width="52" height="7" rx="3.5" fill="rgba(7,94,84,.35)" />
          <rect x="134" y="138" width="36" height="5" rx="2.5" fill="rgba(7,94,84,.18)" />
        </g>
        {/* Bubble 3 (sent — right side) */}
        <g opacity="0">
          <animate attributeName="opacity" from="0" to="1" begin="1.5s" dur=".35s" fill="freeze" />
          <rect x="162" y="156" width="68" height="28" rx="10" fill="#DCF8C6" />
          <rect x="168" y="163" width="48" height="7" rx="3.5" fill="rgba(37,211,102,.55)" />
          <rect x="168" y="174" width="32" height="5" rx="2.5" fill="rgba(37,211,102,.3)" />
        </g>
        {/* Double read ticks */}
        <g opacity="0">
          <animate attributeName="opacity" from="0" to="1" begin="2s" dur=".4s" fill="freeze" />
          <path d="M213 182 l2.5 2.5 4.5-5M218 182 l2.5 2.5 4.5-5" stroke="#53BDEB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Input bar */}
        <rect x="122" y="200" width="116" height="14" fill="#F0F0F0" />
        <rect x="126" y="202" width="80" height="10" rx="5" fill="white" />
        <circle cx="228" cy="207" r="7" fill="#25D366" />
        <path d="M225 207 l3-3 3 3M228 204 v6" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-30,228,207)" />
        {/* Home bar */}
        <rect x="156" y="222" width="48" height="3" rx="1.5" fill="rgba(255,255,255,.12)" />
        {/* Camera pill */}
        <rect x="161" y="16" width="38" height="8" rx="4" fill="#0A0E16" />
      </svg>
    ),
  },
];

const HowItWorks = () => {
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setLit(a => (a + 1) % HIW_STEPS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <section id="how-it-works" style={{ padding: "96px 0", background: T.bg, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg,transparent,${T.borderMd},transparent)` }} />
      <div style={{ ...C }}>
        <R style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: T.blue, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 14 }}>How It Works</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: T.white, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 16 }}>From unboxing to lifetime customer in 4 steps.</h2>
          <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.7, maxWidth: 460, margin: "0 auto" }}>Zero friction. Zero app downloads. Every buyer becomes a verified, reachable contact in your CRM.</p>
        </R>

        {/* Connector rail + step numbers */}
        <div style={{ position: "relative", marginBottom: 32 }}>
          {/* rail line */}
          <div style={{ position: "absolute", top: 20, left: "12.5%", right: "12.5%", height: 2, background: T.border, zIndex: 0 }} />
          {/* animated active segment */}
          <div style={{ position: "absolute", top: 20, left: "12.5%", height: 2, background: T.blue, zIndex: 1, transition: "width .5s ease", width: `${lit * (75 / 3)}%` }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", position: "relative", zIndex: 2 }}>
            {HIW_STEPS.map((step, i) => (
              <div key={i} onClick={() => setLit(i)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, cursor: "pointer" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: i <= lit ? "white" : T.bg3, border: `2px solid ${i <= lit ? step.color : T.border}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all .4s", boxShadow: i === lit ? `0 0 0 6px ${step.color}18` : "none" }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: i <= lit ? step.color : T.subtle }}>{step.num}</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: i === lit ? 700 : 500, color: i === lit ? T.white : T.muted, textAlign: "center", lineHeight: 1.35, transition: "color .3s" }}>{step.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 cards all visible horizontally — equal height */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, alignItems: "stretch" }}>
          {HIW_STEPS.map((step, i) => (
            <R key={i} d={i * 80} style={{ height: "100%" }}>
              <div onClick={() => setLit(i)} style={{ background: i === lit ? "white" : T.card, border: `1.5px solid ${i === lit ? step.color + "45" : T.border}`, borderRadius: 18, padding: "22px 18px 18px", position: "relative", overflow: "hidden", cursor: "pointer", transition: "all .35s", boxShadow: i === lit ? `0 10px 36px ${step.color}18, 0 0 0 1px ${step.color}20` : "none", height: "100%", display: "flex", flexDirection: "column" }}>
                {i === lit && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${step.color},${step.color}88)`, borderRadius: "16px 16px 0 0" }} />}
                {/* Illustration */}
                <div style={{ borderRadius: 12, overflow: "hidden", marginBottom: 16, background: T.bg3, border: `1px solid ${T.border}`, flexShrink: 0 }}>
                  {step.visual}
                </div>
                {/* Label */}
                <div style={{ fontSize: 13, fontWeight: 700, color: i === lit ? T.white : T.text, lineHeight: 1.3, marginBottom: 6, letterSpacing: "-.2px" }}>{step.title}</div>
                <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.55 }}>{step.desc}</div>
                {/* Active progress bar at bottom */}
                {i === lit && <div style={{ position: "absolute", bottom: 0, left: 0, height: 2, background: step.color, animation: "hiwProgress 2.6s linear forwards", borderRadius: "0 0 16px 0" }} />}
              </div>
            </R>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   WHATSAPP SECTION — centered with CRM campaigns mockup
════════════════════════════════════════════════════════════════════════ */

const WhatsAppSection = () => (
  <section id="whatsapp" style={{ padding: "96px 0", background: T.bg3, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 600, background: `radial-gradient(ellipse,rgba(37,211,102,.06) 0%,transparent 60%)`, pointerEvents: "none" }} />
    <div style={{ ...C, position: "relative", zIndex: 1 }}>
      <R style={{ textAlign: "center", marginBottom: 52 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(37,211,102,.1)", border: "1px solid rgba(37,211,102,.22)", borderRadius: 100, padding: "5px 14px 5px 6px", marginBottom: 22 }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M6 1C3.24 1 1 3.24 1 6c0 .8.2 1.55.55 2.2L1 11l2.85-.58A5 5 0 106 1z" fill="white" /></svg>
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#25D366" }}>WhatsApp CRM. Built In.</span>
        </div>
        <h2 style={{ fontSize: 44, fontWeight: 800, color: T.white, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 16 }}>Send one message.<br /><span style={{ color: "#25D366" }}>68% of your buyers will read it.</span></h2>
        <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.72, maxWidth: 500, margin: "0 auto" }}>Your entire verified buyer list, reachable on WhatsApp, for free, with zero per message markup.</p>
      </R>
      <R>
        <div style={{ borderRadius: 20, overflow: "hidden", maxWidth: 900, margin: "0 auto" }}>
          <img src="/wa-illustration.png" alt="WhatsApp Messages Illustration" style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
      </R>
      <R style={{ marginTop: 48 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 44 }}>
          {[["WhatsApp API message setup in 10 minutes", "Get your WhatsApp Business API live and sending messages in under 10 minutes — no technical skills, no waiting."],
          ["Zero per message markup", "No per message marketing fee. WhatsApp broadcasting is included in your Prodyt plan. No hidden bills, ever."],
          ["Know exactly who opened and clicked", "Real time delivery, read rate, and reply tracking per broadcast. Identify engaged buyers and follow up with precision."]
          ].map(([t, d], i) => (
            <div key={i} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 16, padding: "24px 22px" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: T.white, marginBottom: 8, letterSpacing: "-.2px" }}>{t}</div>
              <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.68 }}>{d}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#25D366", color: "white", padding: "15px 36px", borderRadius: 10, fontSize: 16, fontWeight: 700, textDecoration: "none", boxShadow: "0 8px 32px rgba(37,211,102,.28)" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1.5C4.86 1.5 1.5 4.86 1.5 9c0 1.42.38 2.75 1.04 3.9L1.5 16.5l3.72-1.16A7.48 7.48 0 009 16.5c4.14 0 7.5-3.36 7.5-7.5S13.14 1.5 9 1.5z" fill="white" /><circle cx="6" cy="9" r="1.1" fill="#25D366" /><circle cx="9" cy="9" r="1.1" fill="#25D366" /><circle cx="12" cy="9" r="1.1" fill="#25D366" /></svg>
            Start WhatsApp Messages Free
          </a>
          <p style={{ fontSize: 13, color: T.subtle, marginTop: 14 }}>Free setup · Number protected from day one · ₹0 per message send</p>
        </div>
      </R>
    </div>
  </section>
);

/* ════════════════════════════════════════════════════════════════════════
   TESTIMONIALS — auto-scrolling marquee
════════════════════════════════════════════════════════════════════════ */
const TESTI_DATA = [
  {
    init: "SK", brand: "GIZMORE", name: "Sanjay Kalirona", role: "CEO, Gizmore",
    quote: "We have deployed 17,000+ QR codes across our products, automated our feedback collection, and brought our CRM and WhatsApp marketing into a single platform. The technology is strong, the team is sharper, and Jyoti brings a level of partnership that is rare — she thinks about your brand like it is her own. You tell them what you want. They will make it work.",
    metrics: [["17,000+", "QR codes deployed"], ["1 Platform", "CRM + WhatsApp unified"], ["5 min", "WhatsApp API onboarding"]],
    videoTitle: "Sanjay Kalirona, CEO — Gizmore x Prodyt",
    videoThumb: "How Gizmore unified CRM and WhatsApp marketing with 17,000+ QR codes deployed across their product catalogue.",
  },
  {
    init: "AD", brand: "GIZMORE", name: "Adarsh", role: "Head of Marketing, Gizmore",
    quote: "Prodyt brought everything into one place — customer capture through QR, feedback collection, and personalised WhatsApp outreach, all in a single platform. Getting started on WhatsApp Business took just 5 minutes. Jyoti reviews results with us every month, spots gaps before we do, and always comes with ideas. That is not a vendor. That is a growth partner.",
    metrics: [["5 min", "WhatsApp API setup"], ["Monthly", "Strategic reviews with Jyoti"], ["1 Platform", "All channels in one place"]],
    videoTitle: "Adarsh, Head of Marketing — Gizmore x Prodyt",
    videoThumb: "How Gizmore's marketing team unlocked personalised WhatsApp outreach and unified their entire post-purchase stack with Prodyt.",
  },
];

const TestiCard = ({ t }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div style={{ background: "white", border: `1.5px solid ${T.blue}28`, borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 32px rgba(11,27,48,.07), 0 0 0 1px rgba(91,142,255,.06)", position: "relative", display: "flex", flexDirection: "column" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${T.blue},${T.blue2})`, zIndex: 1 }} />
      {/* Video thumbnail */}
      <div style={{ position: "relative", background: `linear-gradient(135deg,${T.bg3} 0%,${T.bg2} 100%)`, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ paddingTop: "52%" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <button onClick={() => setPlaying(p => !p)} style={{ width: 52, height: 52, borderRadius: "50%", background: T.blue, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 6px 24px ${T.blue}55`, transition: "transform .2s" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
            {playing
              ? <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="2" width="4" height="12" rx="1.5" fill="white"/><rect x="9" y="2" width="4" height="12" rx="1.5" fill="white"/></svg>
              : <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 3l9 5-9 5V3z" fill="white"/></svg>}
          </button>
          <span style={{ fontSize: 11, color: T.muted, textAlign: "center", maxWidth: 220, lineHeight: 1.5 }}>{playing ? `Playing: ${t.videoTitle}` : t.videoTitle}</span>
        </div>
        {playing && <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: T.border }}>
          <div style={{ height: "100%", background: T.blue, animation: "hiwProgress 30s linear forwards" }} />
        </div>}
      </div>
      {/* Quote + person */}
      <div style={{ padding: "24px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", gap: 3, marginBottom: 14 }}>
          {[1,2,3,4,5].map(i => <svg key={i} width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1.5l1.3 3.2 3.5.5-2.5 2.4.6 3.4L6.5 9.4l-3 1.6.6-3.4L1.6 5.2l3.5-.5L6.5 1.5z" fill="#F59E0B" /></svg>)}
        </div>
        <p style={{ fontSize: 14, color: T.white, lineHeight: 1.72, fontWeight: 500, flex: 1, marginBottom: 20 }}>"{t.quote}"</p>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: `${T.blue}14`, border: `2px solid ${T.blue}28`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: T.blue, flexShrink: 0 }}>{t.init}</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.white }}>{t.name}</div>
            <div style={{ fontSize: 11, color: T.muted }}>{t.role}</div>
          </div>
          <div style={{ marginLeft: "auto", background: T.bg3, border: `1px solid ${T.border}`, borderRadius: 7, padding: "5px 12px" }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: T.white, letterSpacing: ".2px" }}>{t.brand}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => (
  <section style={{ padding: "72px 0", background: T.bg2, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
    <div style={{ ...C }}>
      <R style={{ textAlign: "center", marginBottom: 40 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: T.blue, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 10 }}>What brands say</p>
        <h2 style={{ fontSize: 34, fontWeight: 800, color: T.white, letterSpacing: "-1.5px", lineHeight: 1.1 }}>Real results from real brands.</h2>
      </R>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "stretch" }}>
        {TESTI_DATA.map((t, i) => <R key={i} d={i * 120}><TestiCard t={t} /></R>)}
      </div>
    </div>
  </section>
);
/* ════════════════════════════════════════════════════════════════════════
   STATS
════════════════════════════════════════════════════════════════════════ */
const Stats = () => (
  <section style={{ padding: "80px 0", background: T.bg2, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
    <div style={{ ...C, display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
      {[{ val: "500+", label: "Brands using Prodyt", sub: "across 12 product categories" }, { val: "2M+", label: "Verified buyer profiles", sub: "captured via QR at unboxing" }, { val: "98.2%", label: "Complaint resolution rate", sub: "within 48 hours, on average" }, { val: "10x", label: "More first-party data", sub: "vs traditional retail CRM" }].map((s, i) => (
        <R key={i} d={i * 80}>
          <div style={{ padding: "0 40px", borderRight: i < 3 ? `1px solid ${T.border}` : "none", textAlign: "center" }}>
            <div style={{ fontSize: 48, fontWeight: 800, color: T.blue, letterSpacing: "-2.5px", lineHeight: 1 }}>{s.val}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.white, marginTop: 10, letterSpacing: "-.2px" }}>{s.label}</div>
            <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>{s.sub}</div>
          </div>
        </R>
      ))}
    </div>
  </section>
);

/* ════════════════════════════════════════════════════════════════════════
   PRICING
════════════════════════════════════════════════════════════════════════ */
const Pricing = () => {
  const [tab, setTab] = useState("whatsapp");
  const isWA = tab === "whatsapp";
  const WA_G = "#25D366";
  const WA_G2 = "#1DAA56";
  const waPlans = [
    {
      name: "PRO MONTHLY",
      badge: "Recommended",
      price: "Free",
      slashed: "₹1,199",
      savings: "First month on us",
      sub: "then ₹1,199/mo · billed monthly",
      cta: "Get Started Free",
      highlight: true,
      features: ["Unlimited Customer Contacts", "WhatsApp Business API — Zero Markup", "QR-Based Product Registration", "Real-Time Campaign Analytics", "Complaint & Warranty Management", "Priority Customer Support"],
    },
    {
      name: "PRO QUARTERLY",
      price: "₹2,997",
      slashed: "₹3,597",
      savings: "Save 17%",
      sub: "billed every 3 months",
      cta: "Choose Plan",
      features: ["Unlimited Customer Contacts", "WhatsApp Business API — Zero Markup", "QR-Based Product Registration", "Real-Time Campaign Analytics", "Complaint & Warranty Management", "Priority Customer Support"],
    },
    {
      name: "PRO HALF YEARLY",
      price: "₹5,994",
      slashed: "₹7,194",
      savings: "Save 17%",
      sub: "billed every 6 months",
      cta: "Choose Plan",
      features: ["Unlimited Customer Contacts", "WhatsApp Business API — Zero Markup", "QR-Based Product Registration", "Real-Time Campaign Analytics", "Complaint & Warranty Management", "Priority Customer Support"],
    },
    {
      name: "PRO YEARLY",
      badge: "Best Value",
      price: "₹10,788",
      slashed: "₹14,388",
      savings: "Save 25%",
      sub: "billed every 1 year",
      cta: "Choose Plan",
      features: ["Unlimited Customer Contacts", "WhatsApp Business API — Zero Markup", "QR-Based Product Registration", "Real-Time Campaign Analytics", "Complaint & Warranty Management", "Priority Customer Support"],
    },
  ];
  return (
    <section id="pricing" style={{ padding: "96px 0", background: T.bg, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 600, background: `radial-gradient(ellipse,rgba(91,142,255,.06) 0%,transparent 65%)`, pointerEvents: "none" }} />
      <div style={{ ...C, position: "relative", zIndex: 1 }}>
        <R style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: T.blue, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 14 }}>Simple, Transparent Pricing</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: T.white, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 16 }}>10x Your Post-Purchase Revenue</h2>
          <p style={{ fontSize: 16, color: T.muted, maxWidth: 520, margin: "0 auto 32px" }}>Zero message markup. Unlimited contacts. Free WhatsApp API setup — on every plan.</p>
          {/* Toggle */}
          <div style={{ display: "inline-flex", background: T.bg3, borderRadius: 12, padding: 4, border: `1px solid ${T.border}` }}>
            {[["whatsapp", "WhatsApp Pricing"], ["crm", "Full CRM Pricing"]].map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)} style={{ padding: "9px 24px", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, transition: "all .25s", background: tab === key ? "white" : "transparent", color: tab === key ? T.white : T.muted, boxShadow: tab === key ? "0 2px 12px rgba(11,27,48,.08)" : "none" }}>{label}</button>
            ))}
          </div>
        </R>

        {isWA ? (
          <R>
            {/* All 4 cards aligned to top — highlight card has extra badge but same top position */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, alignItems: "start" }}>
              {waPlans.map((p, i) => (
                <div key={i} style={{ background: p.highlight ? "white" : T.card, border: `1.5px solid ${p.highlight ? WA_G + "55" : T.border}`, borderRadius: 20, padding: "28px 24px", position: "relative", overflow: "hidden", boxShadow: p.highlight ? `0 16px 56px rgba(37,211,102,.18), 0 0 0 1px rgba(37,211,102,.12)` : "none", display: "flex", flexDirection: "column", transform: p.highlight ? "scale(1.02)" : "scale(1)", transition: "box-shadow .2s" }}>
                  {p.highlight && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg,${WA_G},${WA_G2})`, borderRadius: "18px 18px 0 0" }} />}
                  <div style={{ height: 28, marginBottom: 14, display: "flex", alignItems: "center" }}>
                    {p.badge && (
                      <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: p.highlight ? WA_G : T.blue, borderRadius: 100, padding: "3px 10px" }}>
                        <span style={{ fontSize: 10, fontWeight: 700, color: "white", letterSpacing: ".3px" }}>{p.badge}</span>
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: T.white, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: T.muted, marginBottom: 18, lineHeight: 1.4 }}>{p.sub}</div>
                  <div style={{ height: 52, display: "flex", alignItems: "baseline", gap: 4, marginBottom: 6 }}>
                    <span style={{ fontSize: 34, fontWeight: 800, color: p.highlight ? WA_G : T.white, letterSpacing: "-1.5px", lineHeight: 1 }}>{p.price}</span>
                  </div>
                  <div style={{ height: 20, marginBottom: 18, display: "flex", alignItems: "center" }}>
                    {p.slashed && <span style={{ fontSize: 12, color: T.muted }}><span style={{ textDecoration: "line-through" }}>{p.slashed}</span> &nbsp;<span style={{ color: T.green, fontWeight: 600 }}>{p.savings}</span></span>}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 24, flex: 1 }}>
                    {p.features.map((f, j) => (
                      <div key={j} style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
                        <div style={{ width: 15, height: 15, borderRadius: 4, background: `${WA_G}18`, border: `1px solid ${WA_G}28`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l1.8 2L6.5 2" stroke={WA_G} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </div>
                        <span style={{ fontSize: 12, color: T.text, lineHeight: 1.45 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <a href="#" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: p.highlight ? WA_G : "transparent", color: p.highlight ? "white" : WA_G2, border: p.highlight ? "none" : `1.5px solid ${WA_G}55`, borderRadius: 10, padding: "11px", fontSize: 14, fontWeight: 600, textDecoration: "none", transition: "all .2s" }} onMouseEnter={e => { if (!p.highlight) e.currentTarget.style.background = `${WA_G}12`; }} onMouseLeave={e => { if (!p.highlight) e.currentTarget.style.background = "transparent"; }}>
                    {p.cta}
                  </a>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 24 }}>
              <p style={{ fontSize: 13, color: T.muted }}>No hidden fees · No per-message markups · Cancel anytime</p>
            </div>
          </R>
        ) : (
          <R>
            <div style={{ maxWidth: 560, margin: "0 auto", background: "white", border: `1.5px solid ${T.border}`, borderRadius: 20, padding: "36px 44px 32px", boxShadow: "0 4px 32px rgba(11,27,48,.07)", textAlign: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: T.blueL, border: `1px solid ${T.blueBorder}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
                <Logo height={30} />
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: T.white, letterSpacing: "-.4px", marginBottom: 8 }}>Prodyt Full CRM — Built for Product Brands</h3>
              <p style={{ fontSize: 14, color: T.muted, lineHeight: 1.65, maxWidth: 340, margin: "0 auto 24px" }}>Own your buyer data. Increase repeat purchases. Automate after-sales support. Custom pricing based on your catalogue size, team, and scale.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28, textAlign: "left", maxWidth: 300, margin: "0 auto 28px" }}>
                {["QR-Powered Buyer Registration at Unboxing", "Unlimited Customer Database & Buyer Profiles", "Warranty & Complaint Management Automation", "Integrated WhatsApp Marketing Campaigns", "Advanced Analytics, Exports & Insights", "Dedicated Onboarding & Growth Support"].map((f, i) => (
                  <div key={i} style={{ display: "flex", gap: 9, alignItems: "center" }}>
                    <div style={{ width: 16, height: 16, borderRadius: 5, background: T.blueL, border: `1px solid ${T.blueBorder}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l1.8 2L6.5 2" stroke={T.blue} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    <span style={{ fontSize: 13, color: T.text }}>{f}</span>
                  </div>
                ))}
              </div>
              <a href="#" className="btn-primary" style={{ padding: "12px 36px", fontSize: 14, display: "inline-flex" }}>Get a Custom Quote →</a>
              <p style={{ fontSize: 12, color: T.subtle, marginTop: 12 }}>We respond within 2 business hours · No commitment required</p>
            </div>
          </R>
        )}
      </div>
    </section>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   BLOG & CASE STUDIES
════════════════════════════════════════════════════════════════════════ */
const LI_ICON = <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="#0A66C2"/><rect x="2.5" y="5.5" width="2" height="5.5" fill="white"/><circle cx="3.5" cy="3.5" r="1" fill="white"/><path d="M6.5 5.5v5.5M6.5 7.5c0-1.1.9-2 2-2s2 .9 2 2v3.5" stroke="white" strokeWidth="1.3" strokeLinecap="round"/></svg>;
const IG_ICON = <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="12" height="12" rx="3.5" fill="url(#igB)"/><defs><linearGradient id="igB" x1="1" y1="13" x2="13" y2="1"><stop stopColor="#F58529"/><stop offset=".5" stopColor="#DD2A7B"/><stop offset="1" stopColor="#515BD4"/></linearGradient></defs><rect x="3.5" y="3.5" width="7" height="7" rx="2" stroke="white" strokeWidth="1.2"/><circle cx="7" cy="7" r="1.8" stroke="white" strokeWidth="1.1"/><circle cx="9.8" cy="4.2" r=".7" fill="white"/></svg>;
const X_ICON = <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="#000"/><path d="M3 3.5h2.5l1.5 2 1.8-2H11L8.5 7 11 10.5H8.5L7 8.4 5.2 10.5H3l2.8-3.7L3 3.5z" fill="white"/></svg>;

const POSTS = [
  { type:"Case Study", typeColor:T.blue,    platform:"LinkedIn",  icon:LI_ICON, href:"#", title:"How Gizmore built 18,000 verified buyer profiles in 60 days",           excerpt:"Zero post purchase data to a live first party CRM. How Gizmore used QR codes on packaging to own their buyer relationship.", tag:"Consumer Electronics", read:"4 min", date:"Mar 2026" },
  { type:"Blog",       typeColor:"#7BA7FF", platform:"LinkedIn",  icon:LI_ICON, href:"#", title:"Why product brands lose customers the moment after purchase",             excerpt:"Retailers own the shelf. Marketplaces own the data. Here's how QR based post purchase registration flips that power dynamic.", tag:"Insights", read:"6 min", date:"Feb 2026" },
  { type:"Blog",       typeColor:"#7BA7FF", platform:"Instagram", icon:IG_ICON, href:"#", title:"WhatsApp vs email: 68% vs 18% open rate for product brands",              excerpt:"Why direct to buyer WhatsApp broadcasts are now the highest ROI marketing channel for India's physical product brands.", tag:"WhatsApp", read:"3 min", date:"Feb 2026" },
  { type:"Case Study", typeColor:T.blue,    platform:"LinkedIn",  icon:LI_ICON, href:"#", title:"From 5 days to 18 hours: transforming after sales complaint resolution",   excerpt:"How Prodyt's structured complaint management workflow cut resolution time by 73% at a consumer electronics brand.", tag:"After Sales", read:"5 min", date:"Jan 2026" },
  { type:"Blog",       typeColor:"#7BA7FF", platform:"Instagram", icon:IG_ICON, href:"#", title:"What unboxing registration data reveals about product quality",            excerpt:"Location, batch number, and product variant data collected at unboxing. Here's how smart brands use it for QC and product decisions.", tag:"Product Ops", read:"4 min", date:"Jan 2026" },
  { type:"Blog",       typeColor:"#7BA7FF", platform:"X (Twitter)",icon:X_ICON, href:"#", title:"The hidden cost of not owning your buyer data",                           excerpt:"Lost reorders, zero retention strategy, no data for launches. Calculating what anonymised buyers actually cost your brand each year.", tag:"Insights", read:"5 min", date:"Dec 2025" },
  { type:"Blog",       typeColor:"#7BA7FF", platform:"X (Twitter)",icon:X_ICON, href:"#", title:"Why your warranty card is the most wasted real estate in your packaging",  excerpt:"A QR code on a warranty card is a direct channel to your buyer. Most brands treat it as a legal formality. Here's what they're missing.", tag:"Strategy", read:"3 min", date:"Dec 2025" },
  { type:"Case Study", typeColor:T.blue,    platform:"LinkedIn",  icon:LI_ICON, href:"#", title:"First WhatsApp message: 71% read rate, ₹0 cost per message",             excerpt:"Gizmore's first Prodyt WhatsApp broadcast reached 12,840 verified buyers. Here's the exact setup, message, and result.", tag:"WhatsApp", read:"4 min", date:"Nov 2025" },
  { type:"Blog",       typeColor:"#7BA7FF", platform:"Instagram", icon:IG_ICON, href:"#", title:"Post purchase CRM vs traditional CRM: what's the actual difference",       excerpt:"CRMs are built for sales teams. Post purchase CRM is built for the product. Here's how the data model, inputs, and use cases differ.", tag:"CRM", read:"5 min", date:"Nov 2025" },
];

const PostCard = ({ p }) => (
  <a href={p.href} target="_blank" rel="noopener noreferrer"
    style={{ display:"flex", flexDirection:"column", background:T.card, border:`1px solid ${T.border}`, borderRadius:18, overflow:"hidden", textDecoration:"none", transition:"all .25s", height:"100%" }}
    onMouseEnter={e=>{ e.currentTarget.style.borderColor=T.blueBorder; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 14px 40px rgba(91,142,255,.1)`; }}
    onMouseLeave={e=>{ e.currentTarget.style.borderColor=T.border; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
    <div style={{ height:3, background:`linear-gradient(90deg,${p.typeColor},${p.typeColor}55)` }}/>
    <div style={{ padding:"22px 20px", display:"flex", flexDirection:"column", flex:1 }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
        <span style={{ fontSize:10, fontWeight:700, color:p.typeColor, background:`${p.typeColor}12`, border:`1px solid ${p.typeColor}25`, borderRadius:100, padding:"2px 9px", letterSpacing:".4px", textTransform:"uppercase" }}>{p.type}</span>
        <div style={{ display:"flex", alignItems:"center", gap:5 }}>
          {p.icon}
          <span style={{ fontSize:10, color:T.subtle }}>{p.platform}</span>
          <svg width="9" height="9" viewBox="0 0 10 10" fill="none" style={{opacity:.35}}><path d="M2 8L8 2M5 2h3v3" stroke={T.muted} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>
      <h3 style={{ fontSize:14, fontWeight:700, color:T.white, lineHeight:1.42, letterSpacing:"-.2px", marginBottom:10 }}>{p.title}</h3>
      <p style={{ fontSize:12, color:T.muted, lineHeight:1.65, flex:1, marginBottom:18 }}>{p.excerpt}</p>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", borderTop:`1px solid ${T.border}`, paddingTop:12 }}>
        <span style={{ fontSize:10, fontWeight:600, color:T.subtle, background:T.bg3, borderRadius:5, padding:"2px 7px" }}>{p.tag}</span>
        <span style={{ fontSize:10, color:T.subtle }}>{p.read} · {p.date}</span>
      </div>
    </div>
  </a>
);

const BlogSection = () => {
  const BLOGS = POSTS.filter(p => p.type === "Blog");
  const PER = 3;
  const total = Math.ceil(BLOGS.length / PER);
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1); // 1=forward, -1=back
  const [animKey, setAnimKey] = useState(0);
  const go = (d) => { setDir(d); setPage(p => Math.max(0, Math.min(total-1, p+d))); setAnimKey(k=>k+1); };
  const visible = BLOGS.slice(page*PER, page*PER+PER);

  return (
    <section id="blog" style={{ padding:"96px 0", background:T.bg, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"40%", left:"50%", transform:"translate(-50%,-50%)", width:700, height:500, background:`radial-gradient(ellipse,rgba(91,142,255,.05) 0%,transparent 65%)`, pointerEvents:"none" }}/>
      <div style={{ ...C, position:"relative", zIndex:1 }}>
        {/* Header row */}
        <R style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:44 }}>
          <div>
            <p style={{ fontSize:11, fontWeight:700, color:T.blue, letterSpacing:"3px", textTransform:"uppercase", marginBottom:10 }}>Blog</p>
            <h2 style={{ fontSize:40, fontWeight:800, color:T.white, letterSpacing:"-1.8px", lineHeight:1.1 }}>Insights for product brands.</h2>
            <p style={{ fontSize:15, color:T.muted, marginTop:8, lineHeight:1.6 }}>Data and playbooks on post-purchase CRM, WhatsApp marketing, and buyer retention.</p>
          </div>
          {/* Social follow pills */}
          <div style={{ display:"flex", gap:8, flexShrink:0 }}>
            {[["#0A66C2",LI_ICON,"LinkedIn"],["url(#igB)",IG_ICON,"Instagram"],["#000",X_ICON,"𝕏 Twitter"]].map(([,icon,label],i)=>(
              <a key={i} href="#" style={{ display:"inline-flex", alignItems:"center", gap:6, background:T.card, border:`1px solid ${T.border}`, borderRadius:8, padding:"7px 13px", fontSize:12, fontWeight:500, color:T.muted, textDecoration:"none", transition:"all .2s" }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=T.blueBorder;e.currentTarget.style.color=T.white;}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.muted;}}>
                {icon}<span>{label}</span>
              </a>
            ))}
          </div>
        </R>

        {/* Cards — slide animation via key change */}
        <div style={{ position:"relative", overflow:"hidden" }}>
          <div key={animKey} style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, animation:`blogSlide${dir>0?"In":"Back"} .38s cubic-bezier(.16,1,.3,1) both` }}>
            {visible.map((p,i) => <PostCard key={i} p={p}/>)}
          </div>
        </div>

        {/* Controls */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:16, marginTop:40 }}>
          <button onClick={()=>go(-1)} disabled={page===0} style={{ width:40, height:40, borderRadius:"50%", border:`1.5px solid ${page===0?T.border:T.blueBorder}`, background:"white", cursor:page===0?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", opacity:page===0?.35:1, transition:"all .2s" }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 3L5 7l4 4" stroke={T.white} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            {Array.from({length:total}).map((_,i)=>(
              <div key={i} onClick={()=>{setDir(i>page?1:-1);setPage(i);setAnimKey(k=>k+1);}} style={{ width:i===page?22:7, height:7, borderRadius:4, background:i===page?T.blue:T.border, transition:"all .3s", cursor:"pointer" }}/>
            ))}
          </div>
          <button onClick={()=>go(1)} disabled={page===total-1} style={{ width:40, height:40, borderRadius:"50%", border:`1.5px solid ${page===total-1?T.border:T.blueBorder}`, background:"white", cursor:page===total-1?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", opacity:page===total-1?.35:1, transition:"all .2s" }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke={T.white} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   CTA
════════════════════════════════════════════════════════════════════════ */
const CTA = () => {
  const bgRef = useRef(null);
  useEffect(() => {
    const h = () => { if (bgRef.current) bgRef.current.style.transform = `translateY(${(window.scrollY - bgRef.current.parentElement.offsetTop) * 0.25}px)`; };
    window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <section style={{ padding: "112px 0", background: T.bg, position: "relative", overflow: "hidden" }}>
      <div ref={bgRef} style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 60% 80% at 50% 50%,rgba(59,123,255,.09) 0%,transparent 70%)`, pointerEvents: "none", willChange: "transform" }} />
      <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: .28, pointerEvents: "none" }} />
      <div style={{ ...C, textAlign: "center", position: "relative", zIndex: 1 }}>
        <R>
          <p style={{ fontSize: 11, fontWeight: 700, color: T.blue, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 16 }}>Get Started</p>
          <h2 style={{ fontSize: 52, fontWeight: 800, color: T.white, letterSpacing: "-2.5px", lineHeight: 1.06, maxWidth: 640, margin: "0 auto 18px" }}>
            Your buyers are already out there. Time to meet them.
          </h2>
          <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.7, maxWidth: 440, margin: "0 auto 40px" }}>
            Join 500+ product brands using Prodyt to build first-party buyer databases, resolve complaints faster, and grow on WhatsApp.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
            <a href="#" className="btn-primary" style={{ padding: "15px 36px", fontSize: 16 }}>Get started free →</a>
            <a href="#" className="btn-ghost" style={{ padding: "15px 30px", fontSize: 16 }}>Book a demo</a>
          </div>
          <p style={{ fontSize: 13, color: T.subtle, marginTop: 20 }}>No credit card required · Live in 5 minutes · First month free</p>
        </R>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   FOOTER
════════════════════════════════════════════════════════════════════════ */
const Footer = () => (
  <footer style={{ background: DARK, padding: "64px 0 40px" }}>
    <div style={{ ...C }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, paddingBottom: 48, borderBottom: "1px solid rgba(255,255,255,.08)", marginBottom: 28 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}><Logo height={30} /></div>
          <p style={{ fontSize: 13, color: "#ffffff", lineHeight: 1.8, maxWidth: 240, marginBottom: 24 }}>QR-powered buyer registration, complaint management, and WhatsApp marketing — built for physical product brands in India.</p>
          <div style={{ display: "flex", gap: 8 }}>
            {["𝕏", "in", "f"].map((s, i) => (
              <div key={i} style={{ width: 33, height: 33, background: "rgba(255,255,255,.07)", borderRadius: 8, border: "1px solid rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, cursor: "pointer", color: "rgba(255,255,255,.5)", transition: "all .2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,.14)"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.07)"; e.currentTarget.style.color = "rgba(255,255,255,.5)"; }}
              >{s}</div>
            ))}
          </div>
        </div>
        {[{ t: "Product", l: ["Features", "How It Works", "WhatsApp", "Pricing", "Changelog"] }, { t: "Company", l: ["About Us", "Careers", "Blog", "Contact", "Press"] }, { t: "Legal", l: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Data Security"] }].map((col, i) => (
          <div key={i}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#ffffff", letterSpacing: "1.8px", textTransform: "uppercase", marginBottom: 16 }}>{col.t}</div>
            {col.l.map((l, j) => (
              <div key={j} style={{ marginBottom: 11 }}>
                <a href="#" style={{ fontSize: 13, color: "#ffffff", textDecoration: "none", transition: "opacity .2s" }} onMouseEnter={e => e.target.style.opacity = ".6"} onMouseLeave={e => e.target.style.opacity = "1"}>{l}</a>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "#ffffff" }}>© 2026 Prodyt, a product of Adenovum LLP. All rights reserved.</span>
        <span style={{ fontSize: 12, color: "#ffffff" }}>Made with ❤️ in India</span>
      </div>
    </div>
  </footer>
);

/* ════════════════════════════════════════════════════════════════════════
   WITH / WITHOUT PRODYT
════════════════════════════════════════════════════════════════════════ */
const WithWithout = () => {
  const [mode, setMode] = useState("with");
  const isWith = mode === "with";
  const W = 900, H = 420;
  const cx = 450, cy = 210;
  const nW = 210, nH = 110;
  const NODES = [
    { x: 4, y: 28, label: "Customer Database", sub: ["12,840 profiles", "auto-captured"], bsub: ["Anonymous buyers", "zero data captured"], color: "#5B8EFF" },
    { x: 4, y: 278, label: "Complaint Mgmt", sub: ["98.2% resolved", "within 48 hrs"], bsub: ["Complaints go unheard", "customers churn"], color: "#2563EB" },
    { x: 686, y: 28, label: "Timely Resolutions", sub: ["Avg. 18h", "resolution time"], bsub: ["Issues unresolved", "customers leave"], color: "#7BA7FF" },
    { x: 686, y: 278, label: "WhatsApp Marketing", sub: ["68% read rate", "₹0 per message"], bsub: ["No marketing channel", "zero reach"], color: "#3D7BFF" },
  ];
  const lines = [
    { x1: 4 + nW, y1: 28 + nH / 2, dx: cx - (4 + nW), dy: cy - (28 + nH / 2) },
    { x1: 4 + nW, y1: 278 + nH / 2, dx: cx - (4 + nW), dy: cy - (278 + nH / 2) },
    { x1: 686, y1: 28 + nH / 2, dx: cx - 686, dy: cy - (28 + nH / 2) },
    { x1: 686, y1: 278 + nH / 2, dx: cx - 686, dy: cy - (278 + nH / 2) },
  ];
  const dur = [2.2, 2.8, 2.5, 3.0];
  const del = [0, 0.9, 0.45, 1.4];
  return (
    <section style={{ padding: "96px 0", background: T.bg, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 600, background: `radial-gradient(ellipse,rgba(91,142,255,.05) 0%,transparent 60%)`, pointerEvents: "none" }} />
      <div style={{ ...C, position: "relative", zIndex: 1 }}>
        <R style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: T.blue, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 14 }}>The Difference</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: T.white, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 10 }}>Every untracked customer is <span style={{ color: T.blue }}>a missed opportunity.</span></h2>
          <p style={{ fontSize: 16, color: T.muted, marginBottom: 28, maxWidth: 440, margin: "0 auto 28px" }}>Before and after Prodyt — the difference is stark.</p>
          <div style={{ display: "inline-flex", background: T.card, border: `1px solid ${T.border}`, borderRadius: 100, padding: 4, gap: 2 }}>
            {[["with", "With Prodyt"], ["without", "Without Prodyt"]].map(([m, label]) => (
              <button key={m} onClick={() => setMode(m)} style={{
                padding: "9px 26px", borderRadius: 100, border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all .3s",
                background: mode === m ? (m === "with" ? T.blue : "#DC2626") : "transparent",
                color: mode === m ? "white" : T.muted, fontFamily: F
              }}>
                {label}
              </button>
            ))}
          </div>
        </R>
        <R>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}>
              <defs>
                {lines.map((l, i) => (
                  <linearGradient key={i} id={`wlg${i}`} gradientUnits="userSpaceOnUse"
                    x1={l.x1} y1={l.y1} x2={cx} y2={cy}>
                    <stop offset="0%" stopColor={NODES[i].color} stopOpacity={isWith ? .9 : .2} />
                    <stop offset="100%" stopColor={isWith ? "#5B8EFF" : "#EF4444"} stopOpacity={isWith ? .15 : .06} />
                  </linearGradient>
                ))}
                <filter id="wglow"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                <filter id="wcard"><feDropShadow dx="0" dy="2" stdDeviation="6" floodColor="#0B1B30" floodOpacity=".06" /></filter>
              </defs>

              {/* Connector lines */}
              {lines.map((l, i) => (
                <line key={i} x1={l.x1} y1={l.y1} x2={cx} y2={cy}
                  stroke={`url(#wlg${i})`} strokeWidth={isWith ? "2" : "1"}
                  opacity={isWith ? .8 : .18} />
              ))}

              {/* Animated dots — "with" mode */}
              {isWith && lines.map((l, i) => (
                <circle key={i} cx={l.x1} cy={l.y1} r="5" fill={NODES[i].color} opacity=".95" filter="url(#wglow)">
                  <animateMotion dur={`${dur[i]}s`} begin={`${del[i]}s`} repeatCount="indefinite" path={`M0,0 L${l.dx},${l.dy}`} />
                </circle>
              ))}
              {isWith && lines.map((l, i) => (
                <circle key={`t${i}`} cx={l.x1} cy={l.y1} r="3" fill={NODES[i].color} opacity=".4">
                  <animateMotion dur={`${dur[i]}s`} begin={`${del[i] + 0.2}s`} repeatCount="indefinite" path={`M0,0 L${l.dx},${l.dy}`} />
                </circle>
              ))}

              {/* X marks — "without" */}
              {!isWith && lines.map((l, i) => {
                const mx = l.x1 + l.dx * 0.48, my = l.y1 + l.dy * 0.48;
                return (
                  <g key={i}>
                    <circle cx={mx} cy={my} r="12" fill="white" stroke="#EF4444" strokeWidth="1.5" />
                    <line x1={mx - 5} y1={my - 5} x2={mx + 5} y2={my + 5} stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
                    <line x1={mx + 5} y1={my - 5} x2={mx - 5} y2={my + 5} stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
                  </g>
                );
              })}

              {/* Center hub */}
              <circle cx={cx} cy={cy} r={66} fill={isWith ? "rgba(10,56,145,.07)" : "rgba(239,68,68,.05)"} stroke={isWith ? "rgba(10,56,145,.3)" : "rgba(239,68,68,.25)"} strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r={48} fill={isWith ? "rgba(10,56,145,.05)" : "rgba(239,68,68,.03)"} stroke={isWith ? "rgba(10,56,145,.15)" : "rgba(239,68,68,.12)"} strokeWidth="1" />
              {/* Prodyt logo image */}
              <image href="/logo.png" x={cx - 38} y={cy - 38} width="76" height="76" style={{ opacity: isWith ? 1 : 0.35 }} />

              {/* Node cards */}
              {NODES.map((n, i) => {
                const c = isWith ? n.color : "#EF4444";
                const isR = i >= 2;
                const sub = isWith ? n.sub : n.bsub;
                return (
                  <g key={i}>
                    {/* Card */}
                    <rect x={n.x} y={n.y} width={nW} height={nH} rx="16" fill="white" stroke={c} strokeWidth={isWith ? "1.8" : "1.2"} filter="url(#wcard)" opacity={isWith ? 1 : .75} />
                    {/* Top accent bar */}
                    <rect x={n.x + 14} y={n.y} width={nW - 28} height="4" rx="2" fill={c} opacity={isWith ? .8 : .35} />
                    {/* Icon circle */}
                    <circle cx={n.x + (isR ? nW - 30 : 30)} cy={n.y + 32} r="14" fill={c} opacity={isWith ? .1 : .05} />
                    <circle cx={n.x + (isR ? nW - 30 : 30)} cy={n.y + 32} r="7" fill={c} opacity={isWith ? .6 : .25} />
                    {/* Label */}
                    <text x={n.x + (isR ? 14 : 52)} y={n.y + 28} fontSize="13.5" fontWeight="800"
                      fill={isWith ? "#0B1B30" : "#9CA3AF"} fontFamily="Inter,sans-serif">{n.label}</text>
                    {/* Sub 1 */}
                    <text x={n.x + (isR ? 14 : 52)} y={n.y + 52} fontSize="13" fontWeight="700" fill={isWith ? c : "#D1D5DB"} fontFamily="Inter,sans-serif">{sub[0]}</text>
                    {/* Sub 2 */}
                    <text x={n.x + (isR ? 14 : 52)} y={n.y + 72} fontSize="11.5" fill={isWith ? `${c}BB` : "#D1D5DB"} fontFamily="Inter,sans-serif">{sub[1]}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </R>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   DUAL MODE — CRM vs WhatsApp-only
════════════════════════════════════════════════════════════════════════ */
const DualMode = () => (
  <section id="crm" style={{ padding: "96px 0", background: T.bg2, position: "relative", overflow: "hidden" }}>
    <div style={{ ...C }}>
      <R style={{ textAlign: "center", marginBottom: 64 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(11,27,48,.05)", border: `1px solid ${T.borderMd}`, borderRadius: 100, padding: "5px 16px", marginBottom: 20 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: T.muted, letterSpacing: "2.5px", textTransform: "uppercase" }}>Dual Power</span>
        </div>
        <h2 style={{ fontSize: 44, fontWeight: 800, color: T.white, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 16 }}>One platform, <span style={{ color: T.blue }}>two ways</span> to win</h2>
        <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.7, maxWidth: 480, margin: "0 auto" }}>Full CRM or WhatsApp-only — pick what your business needs.</p>
      </R>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Left: Full CRM */}
        <R d={0}>
          <div style={{ background: T.card, border: `1px solid ${T.blueBorder}`, borderRadius: 24, padding: "44px 40px 40px", height: "100%", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, background: T.blue, borderRadius: "50%", opacity: .04, filter: "blur(40px)", pointerEvents: "none" }} />
            <div style={{ width: 80, height: 48, borderRadius: 14, background: `rgba(10,56,145,.18)`, border: `1.5px solid rgba(10,56,145,.4)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22 }}>
              <Logo height={28} />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: T.white, letterSpacing: "-.5px", marginBottom: 10 }}>Prodyt CRM</h3>
            <p style={{ fontSize: 14, color: T.muted, lineHeight: 1.7, marginBottom: 28 }}>Own your buyers, complaints, and WhatsApp from one workspace.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
              {[
                ["QR-powered registration", "Capture buyers at the point of sale"],
                ["Customer database", "Rich profiles: name, product, city, history"],
                ["Complaint management", "Track & resolve issues with SLA timers"],
                ["Self QR generation", "Create and download QR codes instantly — no vendor dependency, no waiting."],
              ].map(([t, d], i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 20, height: 20, borderRadius: 6, background: T.blueL, border: `1px solid ${T.blueBorder}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5 4.5-5" stroke={T.blue} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: T.white, marginBottom: 2 }}>{t}</div>
                    <div style={{ fontSize: 13, color: T.muted }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
            <a href="#" className="btn-primary" style={{ width: "100%", justifyContent: "center", background: T.blue, color: "white" }}>Get full CRM →</a>
          </div>
        </R>
        {/* Right: WhatsApp-only */}
        <R d={120}>
          <div style={{ background: "rgba(37,211,102,.04)", border: "1px solid rgba(37,211,102,.2)", borderRadius: 24, padding: "44px 40px 40px", height: "100%", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, background: "#25D366", borderRadius: "50%", opacity: .05, filter: "blur(40px)", pointerEvents: "none" }} />
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(37,211,102,.12)", border: "1px solid rgba(37,211,102,.25)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22 }}>
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M13 2C7.48 2 3 6.48 3 12c0 1.88.52 3.63 1.42 5.13L3 23l6.05-1.58A10 10 0 1013 2z" fill="#25D366" /><circle cx="9" cy="12" r="1.3" fill="white" /><circle cx="13" cy="12" r="1.3" fill="white" /><circle cx="17" cy="12" r="1.3" fill="white" /></svg>
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: T.white, letterSpacing: "-.5px", marginBottom: 10 }}>WhatsApp Marketing</h3>
            <p style={{ fontSize: 14, color: T.muted, lineHeight: 1.7, marginBottom: 28 }}>Reach verified buyers on WhatsApp in minutes. No full CRM needed.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
              {[
                ["Bulk broadcast", "Reach thousands instantly, safely"],
                ["WhatsApp Business API setup in 10 minutes", "Go live on WhatsApp Business API in under 10 minutes — zero technical skills needed."],
                ["Read & click analytics", "See who opened, clicked, and replied"],
                ["Number protection", "Your business number stays safe always"],
              ].map(([t, d], i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 20, height: 20, borderRadius: 6, background: "rgba(37,211,102,.12)", border: "1px solid rgba(37,211,102,.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5 4.5-5" stroke="#25D366" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: T.white, marginBottom: 2 }}>{t}</div>
                    <div style={{ fontSize: 13, color: T.muted }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
            <a href="#" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#25D366", color: "white", padding: "13px 28px", borderRadius: 8, fontSize: 15, fontWeight: 600, textDecoration: "none", width: "100%" }}>Start WhatsApp →</a>
          </div>
        </R>
      </div>
    </div>
  </section>
);
/* ════════════════════════════════════════════════════════════════════════
   APP
════════════════════════════════════════════════════════════════════════ */
export default function Website() {
  return (
    <>
      <Styles />
      <Navbar />
      <main>
        <Hero />
        <DualMode />
        <VideoSection />
        <HowItWorks />
        <WithWithout />
        <Features />
        <WhatsAppSection />
        <Testimonials />
        <BlogSection />
        <Stats />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
