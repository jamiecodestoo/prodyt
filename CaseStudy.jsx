import { useState, useEffect, useRef } from "react";

const DARK = "#02060F";
const BLUE = "#0A3891";
const BLUE2 = "#082d73";
const F = "'Inter', sans-serif";
const C = { maxWidth: 1320, margin: "0 auto", padding: "0 80px" };
const CW = { maxWidth: 800, margin: "0 auto", padding: "0 80px" };

const R = ({ children, d = 0, style = {} }) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: .1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(24px)", transition: `opacity .7s ease ${d}ms,transform .7s ease ${d}ms`, ...style }}>
      {children}
    </div>
  );
};

const Logo = ({ height = 28 }) => (
  <img src="/logo.png" alt="Prodyt" style={{ height, width: "auto", display: "block", flexShrink: 0 }} />
);

/* ── GIZMORE LOGO SVG ───────────────────────────────────────────────────── */
const GizmoreLogoMark = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg,#FF5A1F,#FF8C00)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="7" width="18" height="11" rx="2.5" stroke="white" strokeWidth="1.8"/>
        <path d="M7 7V5.5C7 4.12 8.12 3 9.5 3h5C15.88 3 17 4.12 17 5.5V7" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="12" cy="12.5" r="2" fill="white"/>
        <path d="M3 12.5h3M18 12.5h3" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    </div>
    <span style={{ fontSize: 20, fontWeight: 800, color: "#111", letterSpacing: "-.5px" }}>Gizmore</span>
  </div>
);

/* ── NAVBAR ─────────────────────────────────────────────────────────────── */
const Navbar = ({ onBack }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 64, background: scrolled ? `${DARK}f7` : DARK, backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,.07)", boxShadow: "0 1px 32px rgba(5,12,32,.28)", transition: "background .3s" }}>
      <div style={{ ...C, height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <Logo height={28} />
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8, padding: "6px 14px" }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11L5 7l4-4" stroke="rgba(255,255,255,.6)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,.7)", fontFamily: F, fontSize: 13, fontWeight: 500, padding: 0 }}>Back to Prodyt</button>
        </div>
        <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: BLUE, color: "#ffffff", padding: "9px 20px", borderRadius: 8, fontFamily: F, fontSize: 14, fontWeight: 600, border: "none", cursor: "pointer", textDecoration: "none" }}>Book a Demo</a>
      </div>
    </nav>
  );
};

/* ── STAT CARD ──────────────────────────────────────────────────────────── */
const Stat = ({ value, label, sub, color = BLUE, d = 0 }) => (
  <R d={d}>
    <div style={{ textAlign: "center", padding: "32px 24px", background: "white", borderRadius: 20, border: "1px solid rgba(0,0,0,.08)", boxShadow: "0 4px 24px rgba(11,27,48,.06)" }}>
      <div style={{ fontSize: 48, fontWeight: 900, color, letterSpacing: "-2px", lineHeight: 1, marginBottom: 8 }}>{value}</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: "#111", marginBottom: 4 }}>{label}</div>
      {sub && <div style={{ fontSize: 13, color: "#666", lineHeight: 1.5 }}>{sub}</div>}
    </div>
  </R>
);

/* ── MAIN COMPONENT ─────────────────────────────────────────────────────── */
export default function CaseStudy({ onBack }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{background:#F5F8FF;color:#111;font-family:${F};-webkit-font-smoothing:antialiased;overflow-x:hidden}
        @keyframes heroIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .hi0{animation:heroIn .75s cubic-bezier(.16,1,.3,1) .05s both}
        .hi1{animation:heroIn .75s cubic-bezier(.16,1,.3,1) .2s both}
        .hi2{animation:heroIn .75s cubic-bezier(.16,1,.3,1) .35s both}
        .hi3{animation:heroIn .75s cubic-bezier(.16,1,.3,1) .5s both}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#E8EDF5}
        ::-webkit-scrollbar-thumb{background:#666;border-radius:3px}
      `}</style>

      <Navbar onBack={onBack} />

      {/* ── HERO ── */}
      <section style={{ paddingTop: 128, paddingBottom: 80, background: DARK, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 900, height: 700, background: `radial-gradient(ellipse,rgba(10,56,145,.35) 0%,transparent 65%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle,rgba(255,255,255,.04) 1px,transparent 1px)", backgroundSize: "32px 32px", pointerEvents: "none" }} />
        <div style={{ ...C, position: "relative", zIndex: 1 }}>
          {/* Breadcrumb */}
          <div className="hi0" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 40 }}>
            <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,.45)", fontFamily: F, fontSize: 13, padding: 0 }}>Prodyt</button>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2l4 4-4 4" stroke="rgba(255,255,255,.3)" strokeWidth="1.4" strokeLinecap="round"/></svg>
            <span style={{ color: "rgba(255,255,255,.45)", fontSize: 13 }}>Case Studies</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2l4 4-4 4" stroke="rgba(255,255,255,.3)" strokeWidth="1.4" strokeLinecap="round"/></svg>
            <span style={{ color: "rgba(255,255,255,.7)", fontSize: 13, fontWeight: 500 }}>Gizmore</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 60, alignItems: "center" }}>
            <div>
              {/* Tag */}
              <div className="hi0" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(10,56,145,.4)", border: "1px solid rgba(91,142,255,.3)", borderRadius: 100, padding: "5px 14px", marginBottom: 24 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#5B8EFF" }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: "#5B8EFF", letterSpacing: ".5px", textTransform: "uppercase" }}>Case Study · Consumer Electronics</span>
              </div>
              <h1 className="hi1" style={{ fontSize: 52, fontWeight: 900, color: "white", letterSpacing: "-2.5px", lineHeight: 1.06, marginBottom: 22, maxWidth: 680 }}>
                How Gizmore registered <span style={{ color: "#5B8EFF" }}>18,000 buyers</span> and hit a <span style={{ color: "#5B8EFF" }}>71% read rate</span> in 60 days
              </h1>
              <p className="hi2" style={{ fontSize: 18, color: "rgba(255,255,255,.6)", lineHeight: 1.72, maxWidth: 560, marginBottom: 36 }}>
                From zero post-purchase data to a live first-party CRM — with WhatsApp campaigns, QR-powered registration, and 17,000+ codes deployed across products.
              </p>
              <div className="hi3" style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>JK</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>Jatin Khurana</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,.45)" }}>Director, Gizmore</div>
                  </div>
                </div>
                <div style={{ width: 1, height: 28, background: "rgba(255,255,255,.12)" }} />
                <span style={{ fontSize: 13, color: "rgba(255,255,255,.4)" }}>March 2026</span>
              </div>
            </div>

            {/* Company card */}
            <div style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 20, padding: "28px 32px", minWidth: 240 }}>
              <div style={{ marginBottom: 24 }}>
                <GizmoreLogoMark />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[["Industry","Consumer Electronics"],["Founded","2020"],["HQ","New Delhi, India"],["Products","Wearables, Audio, Accessories"],["Platform","Prodyt CRM + WhatsApp"]].map(([k,v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.35)", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 2 }}>{k}</div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,.8)" }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── KEY METRICS ── */}
      <section style={{ padding: "72px 0", background: "#EEF3FF", borderBottom: "1px solid rgba(10,56,145,.1)" }}>
        <div style={{ ...C }}>
          <R style={{ textAlign: "center", marginBottom: 44 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: BLUE, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 10 }}>Results at a glance</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: "#111", letterSpacing: "-1.5px" }}>Numbers that speak for themselves</h2>
          </R>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
            <Stat value="18K+" label="Verified buyers registered" sub="In the first 60 days" color={BLUE} d={0} />
            <Stat value="71%" label="WhatsApp read rate" sub="vs. 18% for email" color="#25D366" d={80} />
            <Stat value="17K+" label="QR codes deployed" sub="Across product packaging" color={BLUE} d={160} />
            <Stat value="₹0" label="Per message cost" sub="Zero markup on every broadcast" color="#F59E0B" d={240} />
          </div>
        </div>
      </section>

      {/* ── CHALLENGE ── */}
      <section style={{ padding: "96px 0", background: "white" }}>
        <div style={{ ...CW }}>
          <R>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(239,68,68,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="#EF4444" strokeWidth="1.5"/><path d="M8 5v3.5M8 10.5v.5" stroke="#EF4444" strokeWidth="1.6" strokeLinecap="round"/></svg>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#EF4444", letterSpacing: "2.5px", textTransform: "uppercase" }}>The Challenge</span>
            </div>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: "#111", letterSpacing: "-1.5px", lineHeight: 1.12, marginBottom: 24 }}>
              Selling millions of units — with zero idea who was buying
            </h2>
            <p style={{ fontSize: 17, color: "#444", lineHeight: 1.8, marginBottom: 24 }}>
              Gizmore had scaled rapidly to become one of India's fastest-growing consumer electronics brands, selling smartwatches, earbuds, and accessories through major e-commerce platforms and offline retail chains.
            </p>
            <p style={{ fontSize: 17, color: "#444", lineHeight: 1.8, marginBottom: 24 }}>
              But with that scale came a structural blind spot: <strong style={{ color: "#111" }}>all buyer data lived with the marketplace or the retailer — never with Gizmore.</strong> When a customer bought a Gizmore product on Flipkart, the brand received a dispatched order notification and nothing else. No name, no phone number, no way to reach back.
            </p>
            <p style={{ fontSize: 17, color: "#444", lineHeight: 1.8 }}>
              The consequences were compounding. Warranty claims arrived through scattered channels with no audit trail. Customer complaints escalated on social media before the internal team even knew an issue existed. And every new product launch meant starting from zero — no buyer base to inform, no community to excite.
            </p>
          </R>

          {/* Pull quote */}
          <R d={100} style={{ margin: "48px 0" }}>
            <div style={{ borderLeft: `4px solid ${BLUE}`, paddingLeft: 28, paddingTop: 4, paddingBottom: 4 }}>
              <p style={{ fontSize: 20, fontWeight: 600, color: "#111", lineHeight: 1.6, fontStyle: "italic", marginBottom: 16 }}>
                "We were shipping lakhs of units every month and had no way to reach even one of those buyers directly. The retailer owned the relationship. We built the product."
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "white" }}>JK</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#111" }}>Jatin Khurana</div>
                  <div style={{ fontSize: 13, color: "#666" }}>Director, Gizmore</div>
                </div>
              </div>
            </div>
          </R>

          {/* Pain points */}
          <R d={80}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                ["No buyer data", "Every sale through marketplace or retail left zero first-party contact data with the brand."],
                ["Untracked complaints", "Warranty and complaint cases arrived from 5+ disconnected channels with no status visibility."],
                ["Zero repeat purchase channel", "Without buyer contact info, re-engagement for new launches meant paid ads every time."],
                ["No feedback loop", "No way to know which SKUs were underperforming until negative reviews hit the listing page."],
              ].map(([t, d], i) => (
                <div key={i} style={{ background: "#FFF5F5", border: "1px solid rgba(239,68,68,.15)", borderRadius: 14, padding: "20px 22px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#EF4444", flexShrink: 0 }} />
                    <span style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>{t}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6 }}>{d}</p>
                </div>
              ))}
            </div>
          </R>
        </div>
      </section>

      {/* ── SOLUTION ── */}
      <section style={{ padding: "96px 0", background: "#F5F8FF" }}>
        <div style={{ ...CW }}>
          <R>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(10,56,145,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 4.5" stroke={BLUE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: BLUE, letterSpacing: "2.5px", textTransform: "uppercase" }}>The Solution</span>
            </div>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: "#111", letterSpacing: "-1.5px", lineHeight: 1.12, marginBottom: 24 }}>
              QR at unboxing. WhatsApp at scale. Everything in one platform.
            </h2>
            <p style={{ fontSize: 17, color: "#444", lineHeight: 1.8, marginBottom: 32 }}>
              Prodyt's implementation at Gizmore started with a single principle: <strong style={{ color: "#111" }}>intercept the buyer at the moment they unbox the product</strong> — before a review is written, before a complaint festers, and before the brand-buyer window closes forever.
            </p>
          </R>

          {/* Steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              {
                step: "01",
                title: "Self-generated QR codes on every SKU",
                desc: "Gizmore used Prodyt's self QR generation feature to create unique QR codes for each product SKU in minutes — no external vendor, no waiting. The codes were printed directly on warranty cards and packaging inserts across 17,000+ units within the first week.",
                color: BLUE,
              },
              {
                step: "02",
                title: "Buyer registration at the point of unboxing",
                desc: "When a buyer scans the QR, they land on a lightweight Prodyt registration flow — no app download, no login friction. Name, phone, city, and product variant are captured automatically. The Gizmore CRM began filling itself from day one.",
                color: BLUE,
              },
              {
                step: "03",
                title: "WhatsApp Business API live in 10 minutes",
                desc: "With Prodyt's guided API setup, Gizmore's WhatsApp Business number was live and verified in under 10 minutes. The entire registered buyer base became immediately reachable — with zero per-message markup and full delivery analytics.",
                color: "#25D366",
              },
              {
                step: "04",
                title: "Complaint management with SLA tracking",
                desc: "Post-purchase QR also enabled buyers to raise complaints directly. Each case landed in a structured dashboard with SLA timers, escalation flags, and resolution tracking — eliminating the chaos of scattered WhatsApp DMs, emails, and calls.",
                color: BLUE,
              },
            ].map(({ step, title, desc, color }, i) => (
              <R key={i} d={i * 80}>
                <div style={{ display: "flex", gap: 28, padding: "32px 0", borderBottom: i < 3 ? "1px solid rgba(0,0,0,.07)" : "none" }}>
                  <div style={{ flexShrink: 0, width: 48, height: 48, borderRadius: 14, background: `${color}12`, border: `1px solid ${color}25`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color, letterSpacing: "-.3px" }}>{step}</span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111", marginBottom: 10, letterSpacing: "-.3px" }}>{title}</h3>
                    <p style={{ fontSize: 15, color: "#555", lineHeight: 1.75 }}>{desc}</p>
                  </div>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS ── */}
      <section style={{ padding: "96px 0", background: "white" }}>
        <div style={{ ...C }}>
          <R style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(34,197,94,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="8" width="3" height="6" rx="1" fill="#22C55E" opacity=".5"/><rect x="6.5" y="5" width="3" height="9" rx="1" fill="#22C55E" opacity=".7"/><rect x="12" y="2" width="3" height="12" rx="1" fill="#22C55E"/></svg>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#22C55E", letterSpacing: "2.5px", textTransform: "uppercase" }}>The Results</span>
            </div>
            <h2 style={{ fontSize: 40, fontWeight: 800, color: "#111", letterSpacing: "-1.8px", lineHeight: 1.1 }}>60 days. Measurable impact across every metric.</h2>
          </R>

          {/* Result cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 48 }}>
            {[
              {
                label: "Buyer registration",
                metric: "18,000+",
                detail: "Verified first-party buyer profiles built in 60 days — zero paid acquisition.",
                context: "Previously: 0 buyer contacts owned by the brand",
                color: BLUE,
              },
              {
                label: "WhatsApp campaign performance",
                metric: "71% read rate",
                detail: "First broadcast sent to 12,840 verified buyers. 71% read, 12% replied.",
                context: "Industry email average: 18% open rate",
                color: "#25D366",
              },
              {
                label: "Complaint resolution",
                metric: "5 days → 18 hrs",
                detail: "Average resolution time dropped 73% after moving to Prodyt's structured workflow.",
                context: "SLA breaches down 91% in month two",
                color: BLUE,
              },
              {
                label: "WhatsApp API setup",
                metric: "< 10 mins",
                detail: "From zero to live WhatsApp Business API — with zero technical team involvement.",
                context: "Previously: 2–3 week third-party setup process",
                color: "#F59E0B",
              },
            ].map(({ label, metric, detail, context, color }, i) => (
              <R key={i} d={i * 80}>
                <div style={{ background: "#F5F8FF", border: "1px solid rgba(10,56,145,.1)", borderRadius: 20, padding: "32px 28px", height: "100%" }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#666", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 14 }}>{label}</div>
                  <div style={{ fontSize: 42, fontWeight: 900, color, letterSpacing: "-1.5px", lineHeight: 1, marginBottom: 14 }}>{metric}</div>
                  <p style={{ fontSize: 15, color: "#444", lineHeight: 1.7, marginBottom: 14 }}>{detail}</p>
                  <div style={{ fontSize: 12, color: "#888", background: "rgba(0,0,0,.04)", borderRadius: 7, padding: "7px 12px", display: "inline-block" }}>{context}</div>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section style={{ padding: "96px 0", background: DARK, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 600, background: `radial-gradient(ellipse,rgba(10,56,145,.4) 0%,transparent 65%)`, pointerEvents: "none" }} />
        <div style={{ ...CW, position: "relative", zIndex: 1 }}>
          <R style={{ textAlign: "center" }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" style={{ marginBottom: 28, opacity: .3 }}>
              <path d="M5 28V18C5 11.37 10.37 6 17 6v4c-3.87 0-7 3.13-7 7v1h7v10H5zm18 0V18c0-6.63 5.37-12 12-12v4c-3.87 0-7 3.13-7 7v1h7v10H23z" fill="white"/>
            </svg>
            <p style={{ fontSize: 24, fontWeight: 600, color: "white", lineHeight: 1.65, fontStyle: "italic", marginBottom: 40, maxWidth: 680, margin: "0 auto 40px" }}>
              "We have deployed 17,000+ QR codes across our products, automated our feedback collection, and brought our CRM and WhatsApp marketing into a single platform. The technology is strong, the team is sharper, and Jyoti brings a level of partnership that is rare — she thinks about your brand like it is her own. You tell them what you want. They will make it work."
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.18)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: "white" }}>JK</div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "white" }}>Jatin Khurana</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>Director, Gizmore · New Delhi</div>
              </div>
              <div style={{ width: 1, height: 32, background: "rgba(255,255,255,.12)", margin: "0 8px" }} />
              <GizmoreLogoMark />
            </div>
          </R>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "96px 0", background: "#EEF3FF", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 500, background: `radial-gradient(ellipse,rgba(10,56,145,.08) 0%,transparent 65%)`, pointerEvents: "none" }} />
        <div style={{ ...C, textAlign: "center", position: "relative", zIndex: 1 }}>
          <R>
            <p style={{ fontSize: 11, fontWeight: 700, color: BLUE, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 16 }}>Ready to start?</p>
            <h2 style={{ fontSize: 48, fontWeight: 900, color: "#111", letterSpacing: "-2.5px", lineHeight: 1.06, maxWidth: 600, margin: "0 auto 18px" }}>
              Build your buyer database. Starting today.
            </h2>
            <p style={{ fontSize: 17, color: "#555", lineHeight: 1.7, maxWidth: 480, margin: "0 auto 40px" }}>
              QR-powered registration, WhatsApp campaigns, and complaint management — live in 10 minutes. No IT team, no setup fees.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: BLUE, color: "#ffffff", padding: "14px 32px", borderRadius: 10, fontFamily: F, fontSize: 15, fontWeight: 700, textDecoration: "none", boxShadow: "0 8px 32px rgba(10,56,145,.2)" }}>Book a Demo →</a>
              <button onClick={onBack} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "white", color: "#111", padding: "14px 28px", borderRadius: 10, fontFamily: F, fontSize: 15, fontWeight: 500, border: "1px solid rgba(0,0,0,.12)", cursor: "pointer", textDecoration: "none" }}>
                ← Back to Prodyt
              </button>
            </div>
          </R>
        </div>
      </section>

      {/* Simple footer */}
      <footer style={{ background: DARK, padding: "32px 0", borderTop: "1px solid rgba(255,255,255,.06)" }}>
        <div style={{ ...C, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Logo height={24} />
          <span style={{ fontSize: 13, color: "rgba(255,255,255,.3)" }}>© 2026 Prodyt. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
