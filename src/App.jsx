import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Check, Target, Crosshair, Flame, BookOpen, Phone, Zap, Shield, Trophy, Mail, Building, Users, ChevronRight, Star, MapPin, Coffee, ShieldCheck } from 'lucide-react';

// ============================================================================
// STYLES
// ============================================================================

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700;800&display=swap');

* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }

.gauntlet-site {
  min-height: 100vh;
  background: #0a0a0a;
  color: #f5f1e8;
  font-family: 'Manrope', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  position: relative;
  overflow-x: hidden;
}

.gauntlet-site::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E");
  opacity: 0.04;
  pointer-events: none;
  z-index: 100;
}

.display { font-family: 'Anton', sans-serif; letter-spacing: 0.02em; text-transform: uppercase; line-height: 0.95; }
.mono-label { font-family: 'Manrope', sans-serif; font-weight: 600; letter-spacing: 0.18em; font-size: 11px; text-transform: uppercase; }

.gold { color: #c9a227; }
.gold-bright { color: #e6b937; }
.paper { color: #f5f1e8; }
.paper-dim { color: #8a8775; }
.danger { color: #c44536; }
.bg-surface { background: #14140e; }

.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
.container-narrow { max-width: 800px; margin: 0 auto; padding: 0 24px; }

.card {
  background: #14140e;
  border: 1px solid #2a2a22;
  border-radius: 2px;
  transition: all 0.2s;
}

.card:hover {
  border-color: #c9a227;
}

.btn-primary {
  background: #c9a227;
  color: #0a0a0a;
  border: none;
  padding: 16px 28px;
  font-family: 'Anton', sans-serif;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 15px;
  cursor: pointer;
  border-radius: 2px;
  transition: all 0.15s;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}
.btn-primary:hover { background: #e6b937; transform: translateY(-1px); }

.btn-ghost {
  background: transparent;
  color: #f5f1e8;
  border: 1px solid #2a2a22;
  padding: 14px 24px;
  font-family: 'Manrope', sans-serif;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  border-radius: 2px;
  transition: all 0.15s;
  letter-spacing: 0.04em;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}
.btn-ghost:hover { border-color: #c9a227; color: #c9a227; }

.input-field {
  background: #0a0a0a;
  border: 1px solid #2a2a22;
  color: #f5f1e8;
  padding: 14px 16px;
  font-family: 'Manrope', sans-serif;
  font-size: 15px;
  width: 100%;
  border-radius: 2px;
  outline: none;
  transition: border 0.15s;
}
.input-field:focus { border-color: #c9a227; }

/* HEADER */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #2a2a22;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.nav-links {
  display: flex;
  gap: 8px;
  align-items: center;
}

.nav-link {
  padding: 10px 14px;
  color: #a8a594;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 2px;
  transition: color 0.15s;
  background: none;
  border: none;
  font-family: inherit;
  letter-spacing: 0.02em;
}
.nav-link:hover { color: #f5f1e8; }
.nav-link.active { color: #c9a227; }

.mobile-menu-btn {
  display: none;
  background: transparent;
  border: 1px solid #2a2a22;
  color: #f5f1e8;
  padding: 8px;
  cursor: pointer;
  border-radius: 2px;
}

.mobile-menu {
  display: none;
  flex-direction: column;
  background: #0a0a0a;
  border-top: 1px solid #2a2a22;
  padding: 12px 24px 20px;
}

.mobile-menu button {
  padding: 14px 0;
  color: #f5f1e8;
  font-size: 15px;
  font-weight: 600;
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
  border-bottom: 1px solid #2a2a22;
  font-family: inherit;
}

@media (max-width: 768px) {
  .nav-links { display: none; }
  .mobile-menu-btn { display: inline-flex; }
  .mobile-menu.open { display: flex; }
}

/* HERO */
.hero {
  padding: 100px 0 80px;
  position: relative;
  background-image: radial-gradient(circle at 20% 20%, rgba(201, 162, 39, 0.08) 0%, transparent 50%),
                    radial-gradient(circle at 80% 80%, rgba(196, 69, 54, 0.05) 0%, transparent 50%);
}

.hero-eyebrow {
  color: #c9a227;
  font-family: 'Manrope', sans-serif;
  font-weight: 700;
  letter-spacing: 0.24em;
  font-size: 12px;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.hero-title {
  font-family: 'Anton', sans-serif;
  font-size: clamp(48px, 8vw, 92px);
  line-height: 0.92;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  margin: 0 0 24px;
}

.hero-title .accent { color: #c9a227; }

.hero-sub {
  font-size: clamp(16px, 2vw, 20px);
  color: #a8a594;
  max-width: 640px;
  margin: 0 0 40px;
  line-height: 1.5;
}

.hero-ctas {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* SECTIONS */
.section {
  padding: 80px 0;
}

.section-eyebrow {
  color: #c9a227;
  font-family: 'Manrope', sans-serif;
  font-weight: 700;
  letter-spacing: 0.24em;
  font-size: 11px;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.section-title {
  font-family: 'Anton', sans-serif;
  font-size: clamp(32px, 5vw, 56px);
  line-height: 1;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  margin: 0 0 20px;
}

.section-sub {
  font-size: 17px;
  color: #a8a594;
  max-width: 640px;
  margin: 0 0 48px;
  line-height: 1.5;
}

/* FEATURE GRID */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-top: 32px;
}

.feature-card {
  background: #14140e;
  border: 1px solid #2a2a22;
  padding: 28px;
  border-radius: 2px;
  transition: all 0.2s;
}
.feature-card:hover { border-color: #c9a227; transform: translateY(-2px); }

.feature-card .icon {
  color: #c9a227;
  margin-bottom: 18px;
}

.feature-card h3 {
  font-family: 'Anton', sans-serif;
  font-size: 24px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0 0 12px;
  line-height: 1;
}

.feature-card p {
  color: #a8a594;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
}

/* PROBLEM SECTION */
.problem-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  margin-top: 32px;
}

.problem-item {
  padding: 24px;
  background: #14140e;
  border: 1px solid #2a2a22;
  border-left: 3px solid #c44536;
  border-radius: 2px;
}

.problem-item .num {
  font-family: 'Anton', sans-serif;
  font-size: 28px;
  color: #c44536;
  margin-bottom: 8px;
}

.problem-item h4 {
  font-family: 'Anton', sans-serif;
  font-size: 18px;
  text-transform: uppercase;
  margin: 0 0 10px;
}

.problem-item p {
  color: #a8a594;
  font-size: 14px;
  line-height: 1.55;
  margin: 0;
}

/* STATS */
.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 20px;
  margin-top: 32px;
}

.stat {
  text-align: center;
  padding: 24px 12px;
}

.stat-num {
  font-family: 'Anton', sans-serif;
  font-size: clamp(48px, 6vw, 72px);
  line-height: 1;
  color: #c9a227;
  margin-bottom: 8px;
}

.stat-label {
  color: #a8a594;
  font-size: 12px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  font-weight: 600;
}

/* PRICING */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 48px;
}

.pricing-card {
  background: #14140e;
  border: 1px solid #2a2a22;
  padding: 32px;
  border-radius: 2px;
  display: flex;
  flex-direction: column;
  position: relative;
}

.pricing-card.featured {
  border-color: #c9a227;
  transform: scale(1.02);
}

.pricing-card .badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: #c9a227;
  color: #0a0a0a;
  padding: 4px 14px;
  font-family: 'Anton', sans-serif;
  letter-spacing: 0.1em;
  font-size: 11px;
  text-transform: uppercase;
  border-radius: 2px;
}

.pricing-tier {
  font-family: 'Manrope', sans-serif;
  font-weight: 700;
  letter-spacing: 0.2em;
  font-size: 12px;
  text-transform: uppercase;
  color: #c9a227;
  margin-bottom: 12px;
}

.pricing-price {
  font-family: 'Anton', sans-serif;
  font-size: 56px;
  line-height: 1;
  margin-bottom: 4px;
}

.pricing-price .period {
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #a8a594;
  letter-spacing: normal;
  text-transform: none;
}

.pricing-desc {
  color: #a8a594;
  font-size: 13px;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid #2a2a22;
}

.pricing-features {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  flex: 1;
}

.pricing-features li {
  display: flex;
  gap: 10px;
  padding: 8px 0;
  font-size: 14px;
  align-items: flex-start;
}

.pricing-features .check {
  color: #c9a227;
  flex-shrink: 0;
  margin-top: 2px;
}

/* CTA SECTION */
.cta-section {
  padding: 100px 0;
  background: linear-gradient(180deg, transparent 0%, rgba(201, 162, 39, 0.03) 100%);
  text-align: center;
}

.cta-title {
  font-family: 'Anton', sans-serif;
  font-size: clamp(40px, 6vw, 72px);
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0 0 20px;
}

/* FOOTER */
.footer {
  border-top: 1px solid #2a2a22;
  padding: 60px 0 40px;
  margin-top: 40px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

@media (max-width: 640px) {
  .footer-grid { grid-template-columns: 1fr; gap: 24px; }
}

.footer-col h5 {
  font-family: 'Manrope', sans-serif;
  font-weight: 700;
  letter-spacing: 0.18em;
  font-size: 11px;
  text-transform: uppercase;
  color: #c9a227;
  margin: 0 0 16px;
}

.footer-col a, .footer-col button {
  display: block;
  color: #a8a594;
  text-decoration: none;
  font-size: 14px;
  padding: 6px 0;
  cursor: pointer;
  background: none;
  border: none;
  font-family: inherit;
  text-align: left;
}
.footer-col a:hover, .footer-col button:hover { color: #f5f1e8; }

.footer-bottom {
  padding-top: 24px;
  border-top: 1px solid #2a2a22;
  display: flex;
  justify-content: space-between;
  color: #6a6858;
  font-size: 12px;
  flex-wrap: wrap;
  gap: 12px;
}

/* OP CARDS (features detail) */
.op-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding: 40px 0;
  border-bottom: 1px solid #2a2a22;
  align-items: center;
}

.op-detail:last-child { border-bottom: none; }

@media (max-width: 768px) {
  .op-detail { grid-template-columns: 1fr; gap: 24px; }
}

.op-detail-content .op-num {
  font-family: 'Manrope', sans-serif;
  font-weight: 700;
  letter-spacing: 0.24em;
  font-size: 11px;
  text-transform: uppercase;
  color: #c9a227;
  margin-bottom: 8px;
}

.op-detail-content h3 {
  font-family: 'Anton', sans-serif;
  font-size: 36px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  line-height: 1;
  margin: 0 0 16px;
}

.op-detail-content p {
  color: #a8a594;
  font-size: 15px;
  line-height: 1.6;
  margin: 0 0 20px;
}

.op-detail-content ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.op-detail-content li {
  display: flex;
  gap: 10px;
  padding: 6px 0;
  font-size: 14px;
  color: #f5f1e8;
}

.op-detail-content li .check {
  color: #c9a227;
  flex-shrink: 0;
  margin-top: 3px;
}

.op-visual {
  background: #14140e;
  border: 1px solid #2a2a22;
  border-radius: 2px;
  padding: 40px;
  min-height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.op-visual::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(201, 162, 39, 0.06), transparent 70%);
}

.op-icon-lg {
  color: #c9a227;
  opacity: 0.3;
  position: relative;
  z-index: 1;
}

.op-visual .op-num-lg {
  position: absolute;
  top: 20px;
  right: 20px;
  font-family: 'Anton', sans-serif;
  font-size: 96px;
  color: #c9a227;
  opacity: 0.15;
  letter-spacing: 0;
}

/* FAQ */
.faq-item {
  padding: 20px 0;
  border-bottom: 1px solid #2a2a22;
}

.faq-item h4 {
  font-family: 'Anton', sans-serif;
  font-size: 20px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0 0 8px;
}

.faq-item p {
  color: #a8a594;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
}

/* ABOUT */
.about-hero {
  padding: 60px 0;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 60px;
  align-items: start;
}

@media (max-width: 768px) {
  .about-hero { grid-template-columns: 1fr; gap: 32px; }
}

.founder-card {
  background: #14140e;
  border: 1px solid #2a2a22;
  padding: 32px;
  border-radius: 2px;
}

.founder-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #c9a227, #e6b937);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Anton', sans-serif;
  font-size: 32px;
  color: #0a0a0a;
  margin-bottom: 20px;
}

.principle {
  padding: 20px 0;
  border-bottom: 1px solid #2a2a22;
}

.principle:last-child { border-bottom: none; }

.principle h4 {
  font-family: 'Anton', sans-serif;
  font-size: 20px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0 0 8px;
  color: #c9a227;
}

.principle p {
  color: #f5f1e8;
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
}

/* CONTACT */
.contact-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 60px;
  padding: 40px 0;
}

@media (max-width: 768px) {
  .contact-grid { grid-template-columns: 1fr; gap: 32px; }
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

@media (max-width: 640px) {
  .form-row { grid-template-columns: 1fr; }
}

.form-label {
  display: block;
  color: #c9a227;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  margin-bottom: 6px;
}

.form-group {
  margin-bottom: 18px;
}

@keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
.fade-in { animation: fadeIn 0.5s ease-out; }
`;

// ============================================================================
// LOGO
// ============================================================================

function Logo() {
  return (
    <div className="nav-logo">
      <div style={{ width: 32, height: 32, background: '#c9a227', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2 }}>
        <Zap size={18} color="#0a0a0a" />
      </div>
      <div>
        <div className="mono-label gold" style={{ margin: 0, fontSize: 9, letterSpacing: '0.24em' }}>Boom Boom</div>
        <div className="display" style={{ fontSize: 16, lineHeight: 1 }}>The Gauntlet</div>
      </div>
    </div>
  );
}

// ============================================================================
// HEADER
// ============================================================================

function Header({ page, setPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = (p) => {
    setPage(p);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Features' },
    { id: 'demo', label: 'Try Demo' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="site-header">
      <div className="nav">
        <div onClick={() => nav('home')}>
          <Logo />
        </div>
        <div className="nav-links">
          {links.map((l) => (
            <button
              key={l.id}
              className={`nav-link ${page === l.id ? 'active' : ''}`}
              onClick={() => nav(l.id)}
            >
              {l.label}
            </button>
          ))}
          <button className="btn-primary" style={{ marginLeft: 12, padding: '12px 20px', fontSize: 13 }} onClick={() => nav('contact')}>
            Request Demo
          </button>
        </div>
        <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {links.map((l) => (
          <button key={l.id} onClick={() => nav(l.id)}>{l.label}</button>
        ))}
        <button className="btn-primary" style={{ marginTop: 12, justifyContent: 'center' }} onClick={() => nav('contact')}>
          Request Demo
        </button>
      </div>
    </header>
  );
}

// ============================================================================
// FOOTER
// ============================================================================

function Footer({ setPage }) {
  const nav = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Logo />
            <p style={{ color: '#8a8775', fontSize: 13, marginTop: 16, maxWidth: 340 }}>
              Combat training for multifamily leasing teams. Built by leasing pros. Battle tested at scale.
            </p>
            <div style={{ marginTop: 20, fontStyle: 'italic', color: '#c9a227', fontSize: 12 }}>
              "Passion applied with precision."
            </div>
          </div>
          <div className="footer-col">
            <h5>Product</h5>
            <button onClick={() => nav('features')}>Features</button>
            <button onClick={() => nav('demo')}>Try Demo</button>
            <button onClick={() => nav('pricing')}>Pricing</button>
            <button onClick={() => nav('contact')}>Request Demo</button>
          </div>
          <div className="footer-col">
            <h5>Company</h5>
            <button onClick={() => nav('about')}>About</button>
            <button onClick={() => nav('contact')}>Contact</button>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 Boom Boom · The Gauntlet</div>
          <div>Built by Eames</div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// HOME PAGE
// ============================================================================

function HomePage({ setPage }) {
  const operations = [
    { icon: Zap, name: 'The Real Gauntlet', desc: 'Randomized chaotic run. Phone, tour, drills, coach. One combined score. The real test.', num: '00' },
    { icon: Target, name: 'Live Roleplay', desc: 'Six prospect archetypes with branching decisions. Every choice scored, every miss diagnosed.', num: '01' },
    { icon: Crosshair, name: 'Objection Drill', desc: 'Eighteen real objections. Master responses. Self-assessment against the moves that actually work.', num: '02' },
    { icon: Flame, name: 'Coach Eames', desc: 'Twelve real situations. Direct diagnosis in the voice of a portfolio manager who lives in the leasing office.', num: '03' },
    { icon: BookOpen, name: 'Closes Academy', desc: 'Ten closes fully broken down. Either or, assumptive, urgency, loop, three certainties, all of it.', num: '04' },
    { icon: Phone, name: 'The Phone Game', desc: 'Pre-tour discovery. Inbound calls, no show recovery, internet lead revival. Win before they walk in.', num: '05' },
    { icon: MapPin, name: 'The Tour', desc: 'Physical tour combat training. Eight scenarios across garden, luxury, and high-rise. Feature dumping gets punished.', num: '06' },
    { icon: Coffee, name: 'The Sit-Down', desc: 'Discovery, budget conversation, yes-chain, pre-tour close. The deal is decided before you stand up.', num: '07' },
    { icon: ShieldCheck, name: 'Fair Housing Combat', desc: 'Real fair housing situations. Steering, ESAs, Section 8, testers, denials. Federal FHA plus NJ LAD.', num: '08' },
    { icon: Zap, name: 'The Boiler Room', desc: 'Real timer. Real hangups. Real pressure. Five phone scenarios with countdown, emotional meters, manager watching.', num: '09' },
  ];

  return (
    <div className="fade-in">
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-eyebrow">Leasing Combat Training</div>
          <h1 className="hero-title">
            Train Closers.<br /><span className="accent">Not Tour Guides.</span>
          </h1>
          <p className="hero-sub">
            The Gauntlet turns your leasing agents into closers with rapid drills, live roleplay, and coaching that actually lands. Built by a portfolio manager who lives in the leasing office. Deployed to your entire team in one link.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => setPage('demo')}>
              Try Live Demo <ArrowRight size={16} />
            </button>
            <button className="btn-ghost" onClick={() => setPage('contact')}>
              Request Full Access
            </button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <div className="container">
          <div className="stats-row">
            <div className="stat">
              <div className="stat-num">8</div>
              <div className="stat-label">Tour Scenarios</div>
            </div>
            <div className="stat">
              <div className="stat-num">8</div>
              <div className="stat-label">Sit-Down Scenarios</div>
            </div>
            <div className="stat">
              <div className="stat-num">8</div>
              <div className="stat-label">Fair Housing Scenarios</div>
            </div>
            <div className="stat">
              <div className="stat-num">5</div>
              <div className="stat-label">Boiler Room Calls</div>
            </div>
            <div className="stat">
              <div className="stat-num">18</div>
              <div className="stat-label">Real Objections</div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section bg-surface" style={{ background: '#0f0f0a' }}>
        <div className="container">
          <div className="section-eyebrow">The Problem</div>
          <h2 className="section-title">Your Team's Leasing Conversion Is Bleeding</h2>
          <p className="section-sub">Most leasing agents are tour guides in a uniform. They know the amenities. They cannot handle an objection. They cannot close. Here is what is actually happening on your properties right now.</p>
          <div className="problem-list">
            <div className="problem-item">
              <div className="num">01</div>
              <h4>Feature Dumping Tours</h4>
              <p>Agents walk prospects through a list of amenities instead of running discovery. Tours end with "let me know what you decide."</p>
            </div>
            <div className="problem-item">
              <div className="num">02</div>
              <h4>Frozen On Objections</h4>
              <p>The same ten objections come up every day. Agents fumble every single one. Deals die because nobody trained for combat.</p>
            </div>
            <div className="problem-item">
              <div className="num">03</div>
              <h4>Managers Cannot Scale</h4>
              <p>Your best closer coaches the team when they have time. They never have time. Training is a folder nobody opens.</p>
            </div>
            <div className="problem-item">
              <div className="num">04</div>
              <h4>Compliance Exposure</h4>
              <p>Untrained agents fumble denials, disclosures, and fair housing scenarios. Every conversation is legal risk.</p>
            </div>
          </div>
        </div>
      </section>

      {/* OPERATIONS OVERVIEW */}
      <section className="section">
        <div className="container">
          <div className="section-eyebrow">The Solution</div>
          <h2 className="section-title">Nine Training Operations. One Real Gauntlet. Total Coverage.</h2>
          <p className="section-sub">Every phase of the leasing conversation. From the inbound call to the close to the renewal. Structured, drilled, and diagnosed.</p>
          <div className="feature-grid">
            {operations.map((op) => (
              <div key={op.name} className="feature-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                  <div className="icon"><op.icon size={28} /></div>
                  <div className="display gold" style={{ fontSize: 32, opacity: 0.3, lineHeight: 1 }}>{op.num}</div>
                </div>
                <h3>{op.name}</h3>
                <p>{op.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <button className="btn-ghost" onClick={() => setPage('features')}>
              See Each Operation In Detail <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* WHO IT IS FOR */}
      <section className="section" style={{ background: '#0f0f0a' }}>
        <div className="container">
          <div className="section-eyebrow">Who This Is For</div>
          <h2 className="section-title">Built For Property Management Companies That Actually Want To Close</h2>
          <div className="feature-grid" style={{ marginTop: 32 }}>
            <div className="feature-card">
              <Building size={24} className="gold" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 20 }}>Multifamily Portfolios</h3>
              <p>Conventional, luxury, mid-market. Five properties or fifty. If you run leasing teams, this is your training system.</p>
            </div>
            <div className="feature-card">
              <Users size={24} className="gold" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 20 }}>Regional Managers</h3>
              <p>Deploy consistent training across every property without flying to each one. Deploy in a day, iterate in real time.</p>
            </div>
            <div className="feature-card">
              <Trophy size={24} className="gold" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 20 }}>Sharp Leasing Teams</h3>
              <p>Give your agents the training they actually want. Battle tested drills in their pocket. No boring compliance videos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container-narrow">
          <div className="section-eyebrow" style={{ textAlign: 'center' }}>Ready</div>
          <h2 className="cta-title">Build The Team You Actually Want.</h2>
          <p style={{ color: '#a8a594', fontSize: 18, marginBottom: 32 }}>
            Deploy in a day. Train in a week. Close in a month.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => setPage('contact')}>
              Request Demo <ArrowRight size={16} />
            </button>
            <button className="btn-ghost" onClick={() => setPage('pricing')}>See Pricing</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// FEATURES PAGE
// ============================================================================

function FeaturesPage({ setPage }) {
  const operations = [
    {
      num: '00',
      icon: Zap,
      name: 'The Real Gauntlet',
      desc: 'One randomized run through every mode. No previews. No do-overs. Combined score at the end. This is the real test that separates closers from tour guides.',
      features: ['Phone Game scenario (5 turns)', 'Roleplay scenario (5 turns)', 'Three objection drills with self assessment', 'One coach situation to internalize', 'One combined score. One tier. One truth.']
    },
    {
      num: '01',
      icon: Target,
      name: 'Live Roleplay',
      desc: 'Six full prospect archetypes with branching dialogue and scored decisions. Brad the budget objector. Lisa the spreadsheet shopper. Karen the burned resident. The Greens couple. Mike with the partner objection. Denise on renewal.',
      features: ['Six full scenarios, five turns each', 'Three response options per turn, all scored 1-10', 'Immediate feedback explaining every miss', 'Full Gauntlet rubric scoring at the end', 'Randomized presentation order for variety']
    },
    {
      num: '02',
      icon: Crosshair,
      name: 'Objection Drill',
      desc: 'Eight rapid rounds from a pool of eighteen real multifamily objections. Type your response, reveal the master response, then self-assess honestly on the specific moves.',
      features: ['Eighteen objections including price, budget, credit, pets, month to month', 'Master responses in the Belfort straight line style', 'Four self assessment moves per round, 2.5 points each', 'Randomized selection every session', 'Total score with performance tier']
    },
    {
      num: '03',
      icon: Flame,
      name: 'Coach Eames',
      desc: 'Twelve real situations. Direct diagnosis in the voice of a portfolio manager who lives in the leasing office. Includes the fair housing compliant application denial script and the relationship first renewal call.',
      features: ['Twelve real situations from the field', 'Full diagnosis, drill, and signoff for each', 'Fair housing compliant application denial coaching', 'Relationship first renewal call methodology', 'No corporate softening, all direct coaching']
    },
    {
      num: '04',
      icon: BookOpen,
      name: 'Closes Academy',
      desc: 'Ten closes fully broken down. The Three Certainties as the foundation, then Either Or, Assumptive, Urgency, Fair Question, Loop, Future Pacing, Soft Hold, Trial Close, Takeaway, and Three Yeses.',
      features: ['Ten closes as a numbered reference library', 'What it is, when to use, how to deliver, real examples', 'The common mistake that kills each close', 'Nightly drill for practice', 'Three Certainties as the foundation for every close']
    },
    {
      num: '05',
      icon: Phone,
      name: 'The Phone Game',
      desc: 'Four scenarios covering the calls that win or lose the tour before it happens. Cold inbound. Internet lead recovery. No show recovery. Pre-tour confirmation call.',
      features: ['Four full call scenarios, five turns each', 'Cold inbound qualification and booking', 'Internet lead recovery script', 'No show recovery without guilt tripping', 'Pre tour confirmation that pre-qualifies']
    },
    {
      num: '06',
      icon: MapPin,
      name: 'The Tour',
      desc: 'Physical tour combat training. Eight scenarios across three property types (garden style, boutique luxury, luxury high-rise) and three difficulty tiers. Every stop tests whether you can hold discipline against feature dumping and close strong on the office return.',
      features: ['Eight full tour scenarios, six to seven stops each', 'Three property types covering the full multifamily spectrum', 'Three difficulty tiers: Rookie, Dialed In, Sharp', 'Location context on every turn so training feels like a real tour', 'Trains specifically against feature dumping and weak office returns']
    },
    {
      num: '07',
      icon: Coffee,
      name: 'The Sit-Down',
      desc: 'Discovery, budget conversation, yes-chain, and pre-tour close. Most deals are decided before the tour starts. Eight scenarios covering everything from the young engaged couple to the tire kicker to hidden urgency prospects who wont tell you the real timeline.',
      features: ['Eight full sit-down scenarios, seven phases each', 'Real discovery over surface questions', 'Budget finesse for the ones who wont share', 'Yes chain construction before you stand up', 'Tests every stage from the greet to the transition']
    },
    {
      num: '08',
      icon: ShieldCheck,
      name: 'Fair Housing Combat',
      desc: 'Real fair housing situations agents face every day. The safe neighborhood question. ESA requests. Section 8 vouchers. Application denials. Tester callers. Occupancy limits. Federal FHA plus NJ Law Against Discrimination. Scoring reflects legal risk, not just closing skill.',
      features: ['Eight scenarios across three tiers', 'Federal FHA plus NJ LAD (source of income, gender identity, marital status)', 'Steering, familial status, ESA, source of income, FCRA, occupancy', 'Legal citations in feedback so agents learn the law not just the moves', 'Scoring reflects legal risk so violations get scored zero not just low']
    },
    {
      num: '09',
      icon: Zap,
      name: 'The Boiler Room',
      desc: 'The flagship differentiator. Five real phone scenarios with a live countdown timer. Prospects hang up if you take too long. Emotional meters track Interest, Trust, and Urgency in real time. Manager avatar reacts to every move. The only training that recreates the actual pressure of a real inbound call.',
      features: ['Five scenarios across three tiers with real countdown timers', 'Prospect hangs up on timeout, deal is gone', 'Live emotional meters for Interest, Trust, and Urgency', 'Manager avatar with live reactions to every choice', 'Body language cues on every prospect line', 'Fair housing and FCRA compliance under real timer pressure']
    },
  ];

  return (
    <div className="fade-in">
      <section className="hero" style={{ padding: '80px 0 40px' }}>
        <div className="container">
          <div className="hero-eyebrow">The Operations</div>
          <h1 className="hero-title">Every Phase.<br /><span className="accent">Fully Trained.</span></h1>
          <p className="hero-sub" style={{ marginBottom: 0 }}>Nine training operations covering the full arc of a leasing conversation, plus the Real Gauntlet combined mode. From the inbound call to the sit-down to the tour to the close to the renewal. Every phase has drills, roleplay, and scoring. Fair housing baked into its own operation. Real timer pressure in the flagship Boiler Room.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          {operations.map((op, i) => (
            <div key={op.num} className="op-detail">
              {i % 2 === 0 ? (
                <>
                  <div className="op-detail-content">
                    <div className="op-num">OP {op.num}</div>
                    <h3>{op.name}</h3>
                    <p>{op.desc}</p>
                    <ul>
                      {op.features.map((f, j) => (
                        <li key={j}><Check size={16} className="check" /> {f}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="op-visual">
                    <div className="op-num-lg">{op.num}</div>
                    <op.icon size={80} className="op-icon-lg" />
                  </div>
                </>
              ) : (
                <>
                  <div className="op-visual">
                    <div className="op-num-lg">{op.num}</div>
                    <op.icon size={80} className="op-icon-lg" />
                  </div>
                  <div className="op-detail-content">
                    <div className="op-num">OP {op.num}</div>
                    <h3>{op.name}</h3>
                    <p>{op.desc}</p>
                    <ul>
                      {op.features.map((f, j) => (
                        <li key={j}><Check size={16} className="check" /> {f}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-surface" style={{ background: '#0f0f0a' }}>
        <div className="container">
          <div className="section-eyebrow">Also Included</div>
          <h2 className="section-title">Manager Tools And Compliance</h2>
          <div className="feature-grid" style={{ marginTop: 32 }}>
            <div className="feature-card">
              <Trophy size={24} className="gold" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 20 }}>Three Tier Difficulty</h3>
              <p>OP 06 and OP 07 scenarios are graded by tier: Rookie for foundation moves, Dialed In for judgment calls, Sharp for hostile and competitive territory. Agents level up intentionally.</p>
            </div>
            <div className="feature-card">
              <Trophy size={24} className="gold" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 20 }}>Manager Dashboard</h3>
              <p>Passcode protected leaderboard showing every agent's average, best score, and sharp count. Assign focus areas. Track progress.</p>
            </div>
            <div className="feature-card">
              <Shield size={24} className="gold" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 20 }}>Fair Housing As An Operation</h3>
              <p>OP 08 is a full training operation dedicated to fair housing scenarios. Federal FHA plus NJ LAD. Steering, ESAs, Section 8, tester callers, denials, occupancy. Scoring reflects legal risk. Not legal advice but the training compliance videos never do.</p>
            </div>
            <div className="feature-card">
              <Zap size={24} className="gold" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 20 }}>Real Pressure Training</h3>
              <p>OP 09 The Boiler Room is the only leasing training with a real countdown timer. Prospects hang up if you take too long. Emotional meters track how you land. Manager is watching. Nobody else has this.</p>
            </div>
            <div className="feature-card">
              <Users size={24} className="gold" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 20 }}>Private Agent Profiles</h3>
              <p>Each device shows only that agent's data. Nobody sees each other's scores. Only the manager sees the leaderboard.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container-narrow">
          <h2 className="cta-title">See It In Action.</h2>
          <p style={{ color: '#a8a594', fontSize: 18, marginBottom: 32 }}>Get a live demo with your team. 30 minutes. No pressure.</p>
          <button className="btn-primary" onClick={() => setPage('contact')}>
            Request Demo <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// PRICING PAGE
// ============================================================================

function PricingPage({ setPage }) {
  const [billing, setBilling] = useState('monthly');
  const [recruitSeats, setRecruitSeats] = useState(1);
  const [squadSeats, setSquadSeats] = useState(3);

  const tiers = [
    {
      name: 'Recruit',
      monthlyPrice: 299,
      annualPrice: 239,
      period: '/ month',
      seats: 'Up to 3 agent seats',
      desc: 'For the individual leasing pro or a small team of two to three agents. Each additional agent saves ten percent.',
      hasSeatSelector: true,
      minSeats: 1,
      maxSeats: 3,
      features: [
        'Start with one agent, add up to two more',
        'Ten percent off each additional agent',
        'All nine training operations',
        'Fair housing combat included',
        'Boiler Room timer training included',
        'Unlimited practice sessions',
        'PWA install on any device',
        'Standard email support'
      ],
      cta: 'Start Free Trial',
    },
    {
      name: 'Squad',
      monthlyPrice: 599,
      annualPrice: 479,
      period: '/ month',
      seats: '3 to 6 agent seats',
      desc: 'For leasing teams from three to six agents at a single community. Everything a manager needs to run team training at scale.',
      featured: true,
      hasSeatSelector: true,
      minSeats: 3,
      maxSeats: 6,
      features: [
        'Three agents included, scale up to six',
        'Ten percent off each additional agent',
        'All nine training operations',
        'Fair housing combat included',
        'Boiler Room timer training included',
        'Manager dashboard with leaderboard',
        'Team performance analytics',
        'Custom onboarding session',
        'Priority support',
        'Compliance training certificate'
      ],
      cta: 'Request Demo',
    },
    {
      name: 'Battalion',
      monthlyPrice: null,
      annualPrice: null,
      customPrice: 'Custom',
      period: 'volume pricing',
      seats: 'Unlimited agent seats',
      desc: 'For portfolios and property management companies deploying across multiple communities.',
      features: [
        'Everything in Squad',
        'Unlimited agent seats',
        'White label option',
        'Custom scenarios for your properties',
        'Regional manager training sessions',
        'Dedicated customer success manager',
        'API access and integrations',
        'Portfolio-wide reporting',
        'Quarterly executive reviews'
      ],
      cta: 'Contact Sales',
    }
  ];

  const faqs = [
    {
      q: 'What kind of properties is this built for?',
      a: 'Multifamily residential of any size. Conventional, luxury, mid-market, student housing, senior living. If you have leasing agents running tours, this trains them.'
    },
    {
      q: 'How does per agent seat pricing work?',
      a: 'Each seat is one named agent login. Their scores, progress, and history stay tied to that seat. Recruit starts at $299 for one agent and gives you ten percent off each additional agent up to three seats total. Squad starts at $599 for three agents and lets you scale up to six seats with the same ten percent discount on each additional. If an agent leaves you can reassign the seat to a new hire. Battalion is for portfolios needing more than six seats or custom features.'
    },
    {
      q: 'How long is onboarding?',
      a: 'Same day for Recruit. A week for Squad including a live team session. Battalion is custom based on portfolio complexity.'
    },
    {
      q: 'Do you offer a free trial?',
      a: 'Yes. Fourteen days free on Recruit and Squad. No credit card required. Full access to every operation.'
    },
    {
      q: 'How does the fair housing training work?',
      a: 'OP 08 Fair Housing Combat is a dedicated operation with eight real scenarios covering federal FHA plus NJ Law Against Discrimination. Steering, ESAs, Section 8 vouchers, application denials, tester callers, occupancy limits. Legal citations in every feedback line so agents learn the law not just the moves.'
    },
    {
      q: 'Can we customize scenarios for our properties?',
      a: 'Yes on Battalion. We build scenarios based on your actual objections, your rent tiers, your amenity packages, and your specific competitor set.'
    },
    {
      q: 'What if my team does not use it?',
      a: 'You can cancel any time on monthly plans. If your team is not opening it in month one, we will help you fix the rollout or refund you.'
    },
    {
      q: 'Do you integrate with our leasing software?',
      a: 'API access is available on Battalion. We support integrations with Yardi, RealPage, Entrata, and other major PMS platforms. Ask us about your specific setup.'
    }
  ];

  return (
    <div className="fade-in">
      <section className="hero" style={{ padding: '80px 0 40px' }}>
        <div className="container">
          <div className="hero-eyebrow">Pricing</div>
          <h1 className="hero-title">Priced To <span className="accent">Deploy Fast.</span></h1>
          <p className="hero-sub">Per agent seat. Unlimited practice. All nine training operations plus the Real Gauntlet. Fair housing combat and Boiler Room included in every tier. Cancel any time on monthly plans.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
            <div style={{ display: 'inline-flex', background: '#0f0f0a', border: '1px solid #2a2a22', borderRadius: 4, padding: 4 }}>
              <button
                onClick={() => setBilling('monthly')}
                style={{
                  padding: '10px 20px',
                  background: billing === 'monthly' ? '#c9a227' : 'transparent',
                  color: billing === 'monthly' ? '#0a0a0a' : '#a8a594',
                  border: 'none',
                  borderRadius: 2,
                  cursor: 'pointer',
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  fontSize: 12,
                  textTransform: 'uppercase',
                  transition: 'all 0.2s'
                }}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling('annual')}
                style={{
                  padding: '10px 20px',
                  background: billing === 'annual' ? '#c9a227' : 'transparent',
                  color: billing === 'annual' ? '#0a0a0a' : '#a8a594',
                  border: 'none',
                  borderRadius: 2,
                  cursor: 'pointer',
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  fontSize: 12,
                  textTransform: 'uppercase',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                Annual
                <span style={{
                  fontSize: 10,
                  padding: '2px 6px',
                  background: billing === 'annual' ? 'rgba(10,10,10,0.2)' : 'rgba(201,162,39,0.2)',
                  color: billing === 'annual' ? '#0a0a0a' : '#c9a227',
                  borderRadius: 2,
                  letterSpacing: '0.05em'
                }}>SAVE 20%</span>
              </button>
            </div>
          </div>

          <div className="pricing-grid">
            {tiers.map((tier) => {
              const basePrice = billing === 'annual' ? tier.annualPrice : tier.monthlyPrice;

              // Discount per additional seat is 10% off the Recruit per-seat rate ($269 monthly, $215 annual)
              const additionalSeatCost = billing === 'annual' ? Math.round(239 * 0.9) : Math.round(299 * 0.9);

              // Get the right seat count based on which tier
              const seats = tier.name === 'Recruit' ? recruitSeats : (tier.name === 'Squad' ? squadSeats : null);
              const setSeats = tier.name === 'Recruit' ? setRecruitSeats : (tier.name === 'Squad' ? setSquadSeats : null);

              let displayPrice;
              let displayPeriod;
              let savingsText = null;

              if (tier.customPrice) {
                displayPrice = tier.customPrice;
                displayPeriod = tier.period;
              } else if (tier.hasSeatSelector) {
                const total = basePrice + (additionalSeatCost * (seats - tier.minSeats));
                displayPrice = `$${total}`;
                displayPeriod = billing === 'annual' ? '/ month, billed annually' : '/ month';

                // Calculate savings vs no-discount pricing
                if (seats > tier.minSeats) {
                  const fullPricePerSeat = billing === 'annual' ? 239 : 299;
                  const noDiscount = basePrice + (fullPricePerSeat * (seats - tier.minSeats));
                  const savings = noDiscount - total;
                  savingsText = `Save $${savings}/mo with additional agent discount`;
                }
              } else {
                displayPrice = `$${basePrice}`;
                displayPeriod = billing === 'annual' ? `${tier.period}, billed annually` : tier.period;
              }

              // Build the seat button range for the selector
              const seatOptions = tier.hasSeatSelector
                ? Array.from({ length: tier.maxSeats - tier.minSeats + 1 }, (_, i) => tier.minSeats + i)
                : [];

              return (
                <div key={tier.name} className={`pricing-card ${tier.featured ? 'featured' : ''}`}>
                  {tier.featured && <div className="badge">Best Value</div>}
                  <div className="pricing-tier">{tier.name}</div>
                  <div className="pricing-price">
                    {displayPrice} <span className="period">{displayPeriod}</span>
                  </div>
                  {tier.hasSeatSelector ? (
                    <div style={{ marginTop: 12, marginBottom: 16, padding: '12px 0', borderTop: '1px solid #2a2a22', borderBottom: '1px solid #2a2a22' }}>
                      <div className="mono-label paper-dim" style={{ marginBottom: 8, fontSize: 10 }}>Number Of Agent Seats</div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {seatOptions.map((n) => (
                          <button
                            key={n}
                            onClick={() => setSeats(n)}
                            style={{
                              flex: 1,
                              padding: '10px 0',
                              background: seats === n ? '#c9a227' : 'transparent',
                              color: seats === n ? '#0a0a0a' : '#a8a594',
                              border: `1px solid ${seats === n ? '#c9a227' : '#2a2a22'}`,
                              borderRadius: 2,
                              cursor: 'pointer',
                              fontFamily: "'Manrope', sans-serif",
                              fontWeight: 700,
                              fontSize: 14,
                              transition: 'all 0.15s'
                            }}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                      {savingsText && (
                        <div className="gold-bright" style={{ marginTop: 8, fontSize: 11, textAlign: 'center', letterSpacing: '0.05em' }}>
                          {savingsText}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="mono-label gold" style={{ marginTop: 8, marginBottom: 12 }}>{tier.seats}</div>
                  )}
                  <p className="pricing-desc">{tier.desc}</p>
                  <ul className="pricing-features">
                    {tier.features.map((f, i) => (
                      <li key={i}><Check size={16} className="check" /> {f}</li>
                    ))}
                  </ul>
                  <button
                    className={tier.featured ? 'btn-primary' : 'btn-ghost'}
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => setPage('contact')}
                  >
                    {tier.cta}
                  </button>
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32, color: '#a8a594', fontSize: 14 }}>
            {billing === 'annual'
              ? 'Annual plans billed upfront. Twenty percent savings versus monthly.'
              : 'Prefer to lock in savings? Switch to annual and save twenty percent.'}
          </div>
        </div>
      </section>

      <section className="section bg-surface" style={{ background: '#0f0f0a' }}>
        <div className="container-narrow">
          <div className="section-eyebrow">Questions</div>
          <h2 className="section-title">Frequently Asked</h2>
          <div style={{ marginTop: 32 }}>
            {faqs.map((f, i) => (
              <div key={i} className="faq-item">
                <h4>{f.q}</h4>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container-narrow">
          <h2 className="cta-title">Still Have Questions?</h2>
          <p style={{ color: '#a8a594', fontSize: 18, marginBottom: 32 }}>Get a personalized walkthrough. See if it fits your team.</p>
          <button className="btn-primary" onClick={() => setPage('contact')}>
            Talk To Us <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// ABOUT PAGE
// ============================================================================

function AboutPage({ setPage }) {
  return (
    <div className="fade-in">
      <section className="hero" style={{ padding: '80px 0 40px' }}>
        <div className="container">
          <div className="hero-eyebrow">About</div>
          <h1 className="hero-title">Built By Someone Who <span className="accent">Lives In The Leasing Office.</span></h1>
          <p className="hero-sub">The Gauntlet exists because most leasing training does not work. Corporate videos. Compliance modules. Binders nobody opens. This is different.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-hero">
            <div>
              <div className="section-eyebrow">The Founder</div>
              <h2 className="section-title">Eames</h2>
              <div style={{ color: '#f5f1e8', fontSize: 16, lineHeight: 1.7 }}>
                <p>
                  U.S. Army veteran. Finance degree from Grand Canyon University. Ten years in multifamily property management. Currently Regional Leasing Portfolio Manager at Living Residential in New Jersey.
                </p>
                <p>
                  I spent a decade watching brilliant leasing agents lose tours they should have closed. Watching managers try to scale their best coaching across dozens of properties. Watching training programs that teach compliance and call them sales. Nothing worked.
                </p>
                <p>
                  So I built The Gauntlet. Not from theory. From ten years of actually closing tours, coaching my own team, and studying every sales system from Belfort's straight line to the classic multifamily closing trilogy. This is what I use to train the agents in my own portfolio. Now it is available to yours.
                </p>
                <p style={{ fontStyle: 'italic', color: '#c9a227', marginTop: 24 }}>
                  "Passion applied with precision. Execute. Track. Adjust. Repeat."
                </p>
              </div>
            </div>
            <div className="founder-card">
              <div className="founder-avatar">E</div>
              <div className="display" style={{ fontSize: 22 }}>Eames</div>
              <div className="paper-dim" style={{ fontSize: 13, marginTop: 4 }}>Founder · The Gauntlet</div>
              <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid #2a2a22', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
                <div><span className="gold">·</span> U.S. Army Veteran</div>
                <div><span className="gold">·</span> 10 Years Multifamily</div>
                <div><span className="gold">·</span> Regional Portfolio Manager</div>
                <div><span className="gold">·</span> NJ Licensed Real Estate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface" style={{ background: '#0f0f0a' }}>
        <div className="container-narrow">
          <div className="section-eyebrow">The Philosophy</div>
          <h2 className="section-title">What We Believe</h2>
          <div style={{ marginTop: 32 }}>
            <div className="principle">
              <h4>Train Closers, Not Tour Guides</h4>
              <p>Anyone can memorize amenities. A closer runs discovery, handles objections, and asks for the deal. That is a different skill and it can be trained.</p>
            </div>
            <div className="principle">
              <h4>Reps Beat Theory</h4>
              <p>You do not become a closer by reading a book. You become a closer by handling the same objection 100 times until the response is automatic. Our training is built for reps.</p>
            </div>
            <div className="principle">
              <h4>Honesty Beats Softening</h4>
              <p>Corporate training rewards politeness. Real coaching tells you exactly what went wrong. Our coach voice does not apologize for being direct.</p>
            </div>
            <div className="principle">
              <h4>Compliance Is Not Optional</h4>
              <p>Fair housing exposure kills companies. Every scenario in The Gauntlet is built on real compliance boundaries. We train the safe move and the closing move as the same move.</p>
            </div>
            <div className="principle">
              <h4>Shipped Beats Perfect</h4>
              <p>We update content quarterly based on what your team actually hits in the field. This is not a training program that ages in a folder. It moves with the market.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container-narrow">
          <h2 className="cta-title">Ready To Train Real Closers?</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
            <button className="btn-primary" onClick={() => setPage('contact')}>
              Request Demo <ArrowRight size={16} />
            </button>
            <button className="btn-ghost" onClick={() => setPage('pricing')}>See Pricing</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// CONTACT PAGE
// ============================================================================

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', properties: '', agents: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="fade-in">
      <section className="hero" style={{ padding: '80px 0 40px' }}>
        <div className="container">
          <div className="hero-eyebrow">Get In Touch</div>
          <h1 className="hero-title">Let's Build <span className="accent">Real Closers.</span></h1>
          <p className="hero-sub">Request a demo, ask about pricing, or just ask a question. We respond within one business day.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="contact-grid">
            <div>
              {submitted ? (
                <div className="card" style={{ padding: 40, textAlign: 'center', borderLeft: '3px solid #c9a227' }}>
                  <Check size={48} className="gold" style={{ marginBottom: 16 }} />
                  <div className="display" style={{ fontSize: 28, marginBottom: 12 }}>Message Received</div>
                  <p style={{ color: '#a8a594', fontSize: 15, lineHeight: 1.6 }}>
                    We will get back to you within one business day. Usually much faster.
                  </p>
                  <p style={{ color: '#c9a227', fontStyle: 'italic', marginTop: 20, fontSize: 13 }}>
                    "Passion applied with precision."
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mono-label gold" style={{ marginBottom: 24 }}>Request A Demo</div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Name</label>
                      <input type="text" className="input-field" value={form.name} onChange={update('name')} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input type="email" className="input-field" value={form.email} onChange={update('email')} required />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Company</label>
                    <input type="text" className="input-field" value={form.company} onChange={update('company')} required />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Number Of Properties</label>
                      <input type="text" className="input-field" placeholder="e.g., 5" value={form.properties} onChange={update('properties')} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Total Leasing Agents</label>
                      <input type="text" className="input-field" placeholder="e.g., 25" value={form.agents} onChange={update('agents')} />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea
                      className="input-field"
                      rows="5"
                      style={{ resize: 'vertical', fontFamily: 'inherit' }}
                      value={form.message}
                      onChange={update('message')}
                      placeholder="Tell us what you are looking for. Number of properties, current training situation, timeline, questions."
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Send Message <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>

            <div>
              <div className="card" style={{ padding: 28, marginBottom: 16 }}>
                <Mail size={20} className="gold" style={{ marginBottom: 12 }} />
                <div className="mono-label paper-dim" style={{ marginBottom: 6 }}>Email</div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>boomboom@thesalesgauntlet.com</div>
                <div style={{ color: '#a8a594', fontSize: 13, marginTop: 8 }}>Response within one business day</div>
              </div>

              <div className="card" style={{ padding: 28, marginBottom: 16 }}>
                <Phone size={20} className="gold" style={{ marginBottom: 12 }} />
                <div className="mono-label paper-dim" style={{ marginBottom: 6 }}>Phone</div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>(609) 366-0397</div>
                <div style={{ color: '#a8a594', fontSize: 13, marginTop: 8 }}>Direct line, business hours ET</div>
              </div>

              <div className="card" style={{ padding: 28, marginBottom: 16 }}>
                <Building size={20} className="gold" style={{ marginBottom: 12 }} />
                <div className="mono-label paper-dim" style={{ marginBottom: 6 }}>Based In</div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>Princeton, NJ</div>
                <div style={{ color: '#a8a594', fontSize: 13, marginTop: 8 }}>Serving property management companies nationwide</div>
              </div>

              <div className="card" style={{ padding: 28, borderLeft: '3px solid #c9a227' }}>
                <div className="mono-label gold" style={{ marginBottom: 10 }}>What Happens Next</div>
                <div style={{ fontSize: 13, lineHeight: 1.7 }}>
                  <div style={{ marginBottom: 12 }}><span className="gold display" style={{ fontSize: 14, marginRight: 8 }}>01</span>We respond within one business day</div>
                  <div style={{ marginBottom: 12 }}><span className="gold display" style={{ fontSize: 14, marginRight: 8 }}>02</span>30 minute discovery call to understand your team</div>
                  <div style={{ marginBottom: 12 }}><span className="gold display" style={{ fontSize: 14, marginRight: 8 }}>03</span>Live demo of The Gauntlet with your team</div>
                  <div><span className="gold display" style={{ fontSize: 14, marginRight: 8 }}>04</span>Custom deployment plan and pricing</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// DEMO PAGE - INTERACTIVE PREVIEW
// ============================================================================

const DEMO_DRILL = {
  objection: "It's out of my budget.",
  why: "The most common objection in the business. Price resistance before value has been established.",
  master: "Out of your budget at first look. I hear that. But let me tell you something. Every person who signed a lease here in the last 90 days said exactly that on their first walk through. Then they did the math themselves. Listen, if I can show you, in the next 60 seconds, three things this place gives you that the cheaper options do not, do I get a fair shot to earn this?",
  keyMoves: [
    "Acknowledge without flinching or apologizing for price",
    "Drop social proof immediately to break the price frame",
    "Use a fair question close to get back in control",
    "Promise value demonstration, not features"
  ],
  selfCheck: [
    "Did I acknowledge without dropping my shoulders",
    "Did I use social proof to reframe",
    "Did I take control with a forward moving question",
    "Did I pivot to value, not to a cheaper unit"
  ]
};

const DEMO_ROLEPLAY = {
  name: 'Brad',
  turn: {
    prospect: "Hey, I am Brad. I saw the listing online, just wanted to take a quick look. Honestly, the price is more than I planned to spend so I will not waste too much of your time.",
    options: [
      {
        text: "No worries Brad. Let me walk you through what we have. 24 hour gym access, rooftop deck with grills, in unit washer and dryer, smart locks, secure package room, dog park out back, stainless steel appliances. The amenity package is honestly the best at this price point in the neighborhood.",
        score: 3,
        feedback: "Feature dump. The longer you list, the more you sound like you are trying to convince him. He already told you the issue is price. You learned nothing about Brad."
      },
      {
        text: "Brad, what made you click on this listing specifically?",
        score: 10,
        feedback: "Boom. One question. You took control by asking instead of pitching. Discovery first, every time. Belfort straight line."
      },
      {
        text: "Yeah totally understand. The price has been a sticking point for a few people. We do have some smaller units if you want to look at those instead.",
        score: 1,
        feedback: "You just lost the deal in 12 seconds. You agreed the price is wrong and offered to downgrade him. Brad came in willing to spend $2,800. You just talked him out of it."
      }
    ]
  }
};

const DEMO_CLOSE = {
  name: 'The Loop',
  short: 'Reframe the objection as the reason to buy.',
  definition: 'The Belfort signature move. You take their objection, agree with the surface concern, and then use the same fact to argue the opposite conclusion.',
  when: 'Any objection that is really about hesitation or fear, not a hard logical block.',
  examples: [
    'It is too expensive. Response: That is exactly why you should see what you get for it. Cheaper places cost more in the long run through turnover and stress.',
    'I am not ready yet. Response: That is exactly why we should lock something in now. Ready people pay premium because they are competing with each other for what is left.',
    'I need to think about it. Response: That is exactly why I want to answer your questions while we are still standing here. Things you cannot answer at home become reasons not to sign.'
  ]
};

function DemoDrillCard() {
  const [phase, setPhase] = useState('respond');
  const [response, setResponse] = useState('');
  const [checks, setChecks] = useState([false, false, false, false]);

  const score = (checks.filter(Boolean).length * 2.5).toFixed(1);

  const reset = () => {
    setPhase('respond');
    setResponse('');
    setChecks([false, false, false, false]);
  };

  return (
    <div className="card" style={{ padding: 32 }}>
      <div style={{ marginBottom: 24 }}>
        <div className="mono-label gold" style={{ marginBottom: 8 }}>OP 02 · Objection Drill · Sample</div>
        <div className="display" style={{ fontSize: 28 }}>Handle This Objection</div>
      </div>

      <div className="card" style={{ padding: 20, marginBottom: 20, borderLeft: '3px solid #c9a227' }}>
        <div className="mono-label gold" style={{ marginBottom: 10 }}>Incoming Objection</div>
        <div className="display" style={{ fontSize: 20, lineHeight: 1.3 }}>"{DEMO_DRILL.objection}"</div>
        <div className="paper-dim" style={{ fontSize: 12, marginTop: 12, lineHeight: 1.5, fontStyle: 'italic' }}>{DEMO_DRILL.why}</div>
      </div>

      {phase === 'respond' && (
        <>
          <div className="mono-label gold" style={{ marginBottom: 10 }}>Your Response</div>
          <textarea
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Type your response. Say it out loud first."
            className="input-field"
            style={{ resize: 'vertical', minHeight: 100, fontFamily: 'inherit' }}
          />
          <button
            onClick={() => setPhase('reveal')}
            className="btn-primary"
            style={{ width: '100%', marginTop: 14, justifyContent: 'center' }}
            disabled={!response.trim()}
          >
            Reveal Master Response
          </button>
        </>
      )}

      {phase === 'reveal' && (
        <>
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div className="mono-label paper-dim" style={{ marginBottom: 6 }}>Your Response</div>
            <div style={{ fontSize: 14, lineHeight: 1.55, fontStyle: 'italic' }}>{response}</div>
          </div>
          <div className="card" style={{ padding: 16, marginBottom: 14, borderLeft: '3px solid #c9a227' }}>
            <div className="mono-label gold" style={{ marginBottom: 10 }}>Master Response</div>
            <div style={{ fontSize: 14, lineHeight: 1.6 }}>{DEMO_DRILL.master}</div>
          </div>
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div className="mono-label gold" style={{ marginBottom: 10 }}>Key Moves</div>
            {DEMO_DRILL.keyMoves.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 6, fontSize: 13 }}>
                <span className="display gold" style={{ fontSize: 12, minWidth: 16 }}>{i + 1}.</span>
                <span>{m}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => setPhase('assess')}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Score Yourself
          </button>
        </>
      )}

      {phase === 'assess' && (
        <>
          <div className="paper-dim" style={{ fontSize: 12, marginBottom: 14 }}>
            Check each box that honestly applies to your response. Be brutal.
          </div>
          {DEMO_DRILL.selfCheck.map((q, i) => (
            <button
              key={i}
              onClick={() => {
                const c = [...checks];
                c[i] = !c[i];
                setChecks(c);
              }}
              className="card"
              style={{ width: '100%', padding: 14, marginBottom: 8, display: 'flex', gap: 12, alignItems: 'center', cursor: 'pointer', textAlign: 'left', color: '#f5f1e8', border: '1px solid #2a2a22', borderRadius: 2 }}
            >
              <span style={{ width: 22, height: 22, border: '1px solid #2a2a22', borderRadius: 2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: checks[i] ? '#c9a227' : '#0a0a0a', flexShrink: 0 }}>
                {checks[i] && <Check size={14} color="#0a0a0a" />}
              </span>
              <span style={{ fontSize: 13, lineHeight: 1.5, flex: 1 }}>{q}</span>
            </button>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0', padding: '14px 16px', background: '#0a0a0a', borderRadius: 2, border: '1px solid #2a2a22' }}>
            <div className="mono-label paper-dim">Your Score</div>
            <div className="display gold" style={{ fontSize: 24 }}>{score}<span className="paper-dim" style={{ fontSize: 14 }}>/10</span></div>
          </div>
          <button onClick={reset} className="btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
            Try Another Response
          </button>
        </>
      )}
    </div>
  );
}

function DemoRoleplayCard() {
  const [pick, setPick] = useState(null);

  const picked = pick !== null ? DEMO_ROLEPLAY.turn.options[pick] : null;

  return (
    <div className="card" style={{ padding: 32 }}>
      <div style={{ marginBottom: 24 }}>
        <div className="mono-label gold" style={{ marginBottom: 8 }}>OP 01 · Roleplay · Sample Turn</div>
        <div className="display" style={{ fontSize: 28 }}>Handle This Prospect</div>
      </div>

      <div className="card" style={{ padding: 16, marginBottom: 20, borderLeft: '2px solid #c9a227' }}>
        <div className="mono-label paper-dim" style={{ marginBottom: 6 }}>Prospect: {DEMO_ROLEPLAY.name}</div>
        <div style={{ fontSize: 15, lineHeight: 1.55 }}>"{DEMO_ROLEPLAY.turn.prospect}"</div>
      </div>

      <div className="mono-label gold" style={{ marginBottom: 12 }}>Your Move</div>

      {DEMO_ROLEPLAY.turn.options.map((opt, idx) => {
        const isSelected = pick === idx;
        const otherSelected = pick !== null && pick !== idx;
        const scoreColor = opt.score >= 8 ? '#c9a227' : opt.score >= 5 ? '#8a8775' : '#c44536';
        return (
          <button
            key={idx}
            onClick={() => pick === null && setPick(idx)}
            disabled={pick !== null}
            style={{
              display: 'block',
              width: '100%',
              padding: 16,
              marginBottom: 10,
              background: isSelected ? `${scoreColor}15` : '#14140e',
              border: `1px solid ${isSelected ? scoreColor : '#2a2a22'}`,
              borderRadius: 2,
              textAlign: 'left',
              color: '#f5f1e8',
              fontSize: 14,
              lineHeight: 1.55,
              fontFamily: 'inherit',
              cursor: pick === null ? 'pointer' : 'default',
              opacity: otherSelected ? 0.4 : 1,
              transition: 'all 0.15s'
            }}
          >
            {opt.text}
          </button>
        );
      })}

      {picked && (
        <div className="card fade-in" style={{ padding: 18, marginTop: 16, borderLeft: `3px solid ${picked.score >= 8 ? '#c9a227' : picked.score >= 5 ? '#8a8775' : '#c44536'}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div className="mono-label gold">Score On This Move</div>
            <div className="display" style={{ fontSize: 28 }}>{picked.score}<span className="paper-dim" style={{ fontSize: 14 }}>/10</span></div>
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.55 }}>{picked.feedback}</div>
          <button onClick={() => setPick(null)} className="btn-ghost" style={{ width: '100%', marginTop: 14, justifyContent: 'center' }}>
            Try A Different Move
          </button>
        </div>
      )}
    </div>
  );
}

function DemoClosesCard() {
  return (
    <div className="card" style={{ padding: 32 }}>
      <div style={{ marginBottom: 24 }}>
        <div className="mono-label gold" style={{ marginBottom: 8 }}>OP 04 · Closes Academy · Sample</div>
        <div className="display" style={{ fontSize: 28 }}>{DEMO_CLOSE.name}</div>
        <div className="paper-dim" style={{ fontSize: 14, marginTop: 6 }}>{DEMO_CLOSE.short}</div>
      </div>

      <div className="card" style={{ padding: 18, marginBottom: 14, borderLeft: '3px solid #c9a227' }}>
        <div className="mono-label gold" style={{ marginBottom: 10 }}>What It Is</div>
        <div style={{ fontSize: 14, lineHeight: 1.6 }}>{DEMO_CLOSE.definition}</div>
      </div>

      <div className="card" style={{ padding: 18, marginBottom: 14 }}>
        <div className="mono-label gold" style={{ marginBottom: 10 }}>When To Use It</div>
        <div style={{ fontSize: 14, lineHeight: 1.55 }}>{DEMO_CLOSE.when}</div>
      </div>

      <div className="card" style={{ padding: 18 }}>
        <div className="mono-label gold-bright" style={{ marginBottom: 12 }}>In The Field</div>
        {DEMO_CLOSE.examples.map((ex, i) => (
          <div key={i} style={{ padding: '10px 0', borderBottom: i < DEMO_CLOSE.examples.length - 1 ? '1px solid #2a2a22' : 'none', display: 'flex', gap: 10 }}>
            <span className="display gold" style={{ fontSize: 12, minWidth: 16 }}>{i + 1}.</span>
            <span style={{ fontSize: 13, lineHeight: 1.55, fontStyle: 'italic' }}>"{ex}"</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// BOILER ROOM LITE — Live timer demo, one scenario, no meters/manager
// ============================================================================
function DemoBoilerCard() {
  const scenario = {
    callerName: 'Jenna Reyes',
    callerSource: 'Internet lead, saw listing 4hr ago',
    baseTime: 22,
    turns: [
      {
        prospect: "Hey, I saw your 2 bedroom online. Is it still available?",
        options: [
          { text: "Yes we have a few 2 bedroom floor plans, let me pull up which one you saw.", score: 5, type: 'mid', label: 'Too much air', feedback: "You confirmed but handed pace back to her. On a hot inbound, book first, sort inventory later." },
          { text: "Yes it is. Want to tour today or this week?", score: 10, type: 'good', label: 'That is the play', feedback: "Fast, confirmed, moved straight to booking. That is the whole inbound in one line." },
          { text: "Yes we have three 2 bedroom floor plans from 950 to 1150 square feet with different amenity packages...", score: 1, type: 'bad', label: 'Feature dump', feedback: "You buried the confirmation under a wall of features. She checked out at word 12." }
        ]
      },
      {
        prospect: "OK, tomorrow maybe? What's the earliest?",
        options: [
          { text: "Let me check with my manager and I'll call you back.", score: 0, type: 'bad', label: 'You lost her', feedback: "You broke the momentum. She is booking with someone else in the next ten minutes." },
          { text: "Whenever works for you, we're pretty flexible.", score: 4, type: 'mid', label: 'Weak', feedback: "Whenever sounds accommodating but you dodged the ask. Two times, make her pick." },
          { text: "I can do 10am or 2pm. Which works?", score: 10, type: 'good', label: 'Perfect close', feedback: "Either or with two specific times. She picks one. Tour booked in ten seconds." }
        ]
      },
      {
        prospect: "Let's do 2pm. Actually one question, what's the pet fee? I have a big dog.",
        options: [
          { text: "Great, 2pm works. What breed? We have some restrictions I want to walk through.", score: 4, type: 'mid', label: 'Can of worms', feedback: "You just turned a booked tour into a potential objection call. Handle breed in person." },
          { text: "Confirmed 2pm. Pet fee is $400, no weight limit. See you tomorrow.", score: 10, type: 'good', label: 'Lock and go', feedback: "Locked the appointment. Answered briefly. Did NOT open the breed conversation on the phone." },
          { text: "Big dog? We do have breed restrictions so I want to check that before you waste your time.", score: 0, type: 'bad', label: 'Waste your time', feedback: "Waste your time kills the tour before she even arrives." }
        ]
      }
    ]
  };

  const [phase, setPhase] = useState('ringing');
  const [currentTurn, setCurrentTurn] = useState(0);
  const [timeLeft, setTimeLeft] = useState(scenario.baseTime);
  const [scores, setScores] = useState([]);
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    if (phase !== 'call') return;
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const remaining = Math.max(0, scenario.baseTime - elapsed);
      setTimeLeft(remaining);
      if (remaining <= 0) {
        clearInterval(interval);
        setPhase('hangup');
      }
    }, 50);
    return () => clearInterval(interval);
  }, [phase, currentTurn]);

  function handleChoice(idx) {
    if (selectedIdx !== null) return;
    const turn = scenario.turns[currentTurn];
    const choice = turn.options[idx];
    setSelectedIdx(idx);
    setScores([...scores, { score: choice.score, label: choice.label, type: choice.type, feedback: choice.feedback }]);
  }

  function nextTurn() {
    if (currentTurn === scenario.turns.length - 1) {
      setPhase('debrief');
    } else {
      setCurrentTurn(currentTurn + 1);
      setSelectedIdx(null);
      setTimeLeft(scenario.baseTime);
      setPhase('call');
    }
  }

  function retry() {
    setCurrentTurn(0);
    setTimeLeft(scenario.baseTime);
    setScores([]);
    setSelectedIdx(null);
    setPhase('ringing');
  }

  if (phase === 'ringing') {
    return (
      <div>
        <div className="mono-label gold" style={{ marginBottom: 8 }}>Try It Live</div>
        <h2 style={{ fontSize: 28, marginBottom: 12, fontFamily: 'Anton, sans-serif', textTransform: 'uppercase', letterSpacing: '0.02em' }}>The Boiler Room</h2>
        <p style={{ color: '#a8a594', marginBottom: 32, fontSize: 15, lineHeight: 1.6 }}>A real internet lead is calling. You have {scenario.baseTime} seconds to respond each turn. Take too long and she hangs up. This is what your team practices in the full app.</p>
        <div style={{ textAlign: 'center', padding: '40px 20px', background: '#14140e', border: '2px solid #c9a227', borderRadius: 4, boxShadow: '0 0 40px rgba(201, 162, 39, 0.2)' }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>📞</div>
          <div className="mono-label gold" style={{ marginBottom: 8, letterSpacing: '0.25em' }}>Incoming Call</div>
          <div style={{ fontSize: 26, marginBottom: 4, fontFamily: 'Anton, sans-serif', textTransform: 'uppercase' }}>{scenario.callerName}</div>
          <div style={{ color: '#a8a594', fontSize: 13, marginBottom: 28 }}>{scenario.callerSource}</div>
          <button className="btn-primary" onClick={() => setPhase('call')} style={{ padding: '16px 40px', fontSize: 14 }}>Answer</button>
          <div style={{ marginTop: 24, padding: '10px 14px', background: 'rgba(201, 162, 39, 0.1)', borderLeft: '2px solid #c9a227', fontSize: 12, textAlign: 'left', color: '#f5f1e8', lineHeight: 1.5 }}>
            <strong style={{ color: '#c9a227' }}>⏱ Timer starts the moment you answer.</strong>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'hangup') {
    return (
      <div>
        <div className="mono-label gold" style={{ marginBottom: 8 }}>Boiler Room Demo</div>
        <h2 style={{ fontSize: 28, marginBottom: 24, fontFamily: 'Anton, sans-serif', textTransform: 'uppercase' }}>The Boiler Room</h2>
        <div style={{ textAlign: 'center', padding: '50px 24px', background: '#14140e', border: '2px solid #d94a2f', borderRadius: 4 }}>
          <div style={{ fontSize: 50, marginBottom: 16 }}>📵</div>
          <div style={{ fontSize: 32, marginBottom: 8, fontFamily: 'Anton, sans-serif', textTransform: 'uppercase' }}>Click.</div>
          <div style={{ color: '#a8a594', fontSize: 14, marginBottom: 8 }}>The line goes dead.</div>
          <div style={{ color: '#d94a2f', fontFamily: 'Manrope, sans-serif', fontWeight: 700, letterSpacing: '0.2em', fontSize: 11, textTransform: 'uppercase', margin: '20px 0 24px' }}>You took too long. She hung up.</div>
          <div style={{ color: '#d94a2f', fontSize: 13, marginBottom: 20, fontStyle: 'italic' }}>Real prospects do not wait. Now imagine this happening ten times a week to your team.</div>
          <button className="btn-primary" onClick={retry} style={{ marginRight: 8 }}>Take The Call Again</button>
        </div>
      </div>
    );
  }

  if (phase === 'debrief') {
    const total = scores.reduce((s, t) => s + t.score, 0);
    const max = scenario.turns.length * 10;
    const pct = total / max;
    let grade, gradeColor, comment;
    if (pct >= 0.93) { grade = 'ELITE CLOSER'; gradeColor = '#e6b937'; comment = 'Clinic. This is what the full app trains into muscle memory.'; }
    else if (pct >= 0.75) { grade = 'SHARP'; gradeColor = '#c9a227'; comment = 'You handled it. A couple moves could be tighter but you closed her.'; }
    else if (pct >= 0.55) { grade = 'DIALED IN'; gradeColor = '#a8b070'; comment = 'You survived. Real closers do not survive calls, they own them.'; }
    else { grade = 'ROOKIE'; gradeColor = '#a8a594'; comment = 'This one got away. This is what your team drills against.'; }

    return (
      <div>
        <div className="mono-label gold" style={{ marginBottom: 8 }}>Boiler Room Demo</div>
        <h2 style={{ fontSize: 28, marginBottom: 24, fontFamily: 'Anton, sans-serif', textTransform: 'uppercase' }}>Call Debrief</h2>
        <div style={{ textAlign: 'center', padding: '32px 20px', background: '#14140e', border: `1px solid ${gradeColor}`, borderRadius: 4, marginBottom: 16 }}>
          <div className="mono-label" style={{ color: '#a8a594', marginBottom: 8, letterSpacing: '0.25em' }}>Your Rating</div>
          <div style={{ fontSize: 44, color: gradeColor, fontFamily: 'Anton, sans-serif', textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 1 }}>{grade}</div>
          <div style={{ color: '#a8a594', fontSize: 13, marginTop: 8 }}>{total} / {max} points</div>
        </div>
        <div style={{ background: '#14140e', borderLeft: '3px solid #c9a227', padding: '14px 18px', borderRadius: 2, fontStyle: 'italic', color: '#f5f1e8', lineHeight: 1.5, marginBottom: 16 }}>{comment}</div>
        <div className="mono-label gold" style={{ margin: '20px 0 8px' }}>Turn Breakdown</div>
        {scores.map((t, i) => (
          <div key={i} style={{ background: '#14140e', border: '1px solid #2a2a22', padding: '12px 16px', marginBottom: 6, borderRadius: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="mono-label" style={{ color: '#a8a594', fontSize: 10 }}>Turn {i + 1}</div>
              <div style={{ color: '#a8a594', fontSize: 11, marginTop: 2 }}>{t.label}</div>
            </div>
            <div style={{ fontSize: 22, fontFamily: 'Anton, sans-serif', color: t.score >= 8 ? '#7aab55' : t.score >= 5 ? '#c9a227' : '#d94a2f' }}>{t.score}/10</div>
          </div>
        ))}
        <div style={{ marginTop: 20, padding: 20, background: 'rgba(201, 162, 39, 0.08)', border: '1px solid rgba(201, 162, 39, 0.3)', borderRadius: 4 }}>
          <div className="mono-label gold" style={{ marginBottom: 8 }}>In The Full App</div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: '#f5f1e8', marginBottom: 12 }}>OP 09 The Boiler Room includes five scenarios across three difficulty tiers. Emotional meters track prospect Interest, Trust, and Urgency in real time. Manager avatar reacts to every move. Fair housing testers and FCRA compliance under real timer pressure.</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={retry}>Take Another Call</button>
          </div>
        </div>
      </div>
    );
  }

  const turn = scenario.turns[currentTurn];
  const warning = timeLeft <= (scenario.baseTime * 0.35);
  const feedbackChoice = selectedIdx !== null ? turn.options[selectedIdx] : null;
  const isLastTurn = currentTurn === scenario.turns.length - 1;

  return (
    <div>
      <div className="mono-label gold" style={{ marginBottom: 8 }}>Boiler Room Demo · Turn {currentTurn + 1} of {scenario.turns.length}</div>
      <h2 style={{ fontSize: 24, marginBottom: 20, fontFamily: 'Anton, sans-serif', textTransform: 'uppercase' }}>{scenario.callerName} on the line</h2>

      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4, fontFamily: 'Manrope, sans-serif', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a8a594' }}>
          <span>Response Timer</span>
          <span style={{ fontSize: 22, fontFamily: 'Anton, sans-serif', color: warning ? '#ff6b47' : '#c9a227' }}>{Math.ceil(timeLeft)}s</span>
        </div>
        <div style={{ height: 6, background: '#1a1a12', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${(timeLeft / scenario.baseTime) * 100}%`, background: warning ? 'linear-gradient(90deg, #d94a2f, #ff6b47)' : 'linear-gradient(90deg, #c9a227, #e6b937)', transition: 'width 0.1s linear' }}></div>
        </div>
      </div>

      <div style={{ background: '#14140e', borderLeft: '3px solid #c9a227', padding: '14px 18px', marginBottom: 16, borderRadius: 2 }}>
        <div className="mono-label gold" style={{ fontSize: 10, marginBottom: 6 }}>📞 {scenario.callerName}</div>
        <div style={{ fontSize: 15, lineHeight: 1.5, color: '#f5f1e8', fontStyle: 'italic' }}>"{turn.prospect}"</div>
      </div>

      <div className="mono-label" style={{ color: '#a8a594', marginBottom: 10 }}>Your Response</div>
      {turn.options.map((opt, i) => (
        <button
          key={i}
          onClick={() => handleChoice(i)}
          disabled={selectedIdx !== null}
          style={{
            display: 'block',
            width: '100%',
            background: selectedIdx === i ? 'rgba(201, 162, 39, 0.1)' : '#14140e',
            border: selectedIdx === i ? '1px solid #c9a227' : '1px solid #2a2a22',
            color: '#f5f1e8',
            padding: '12px 16px',
            marginBottom: 8,
            textAlign: 'left',
            fontSize: 14,
            lineHeight: 1.4,
            cursor: selectedIdx === null ? 'pointer' : 'not-allowed',
            borderRadius: 2,
            opacity: selectedIdx !== null && selectedIdx !== i ? 0.5 : 1,
            fontFamily: 'inherit'
          }}
        >
          {opt.text}
        </button>
      ))}

      {feedbackChoice && (
        <div style={{
          marginTop: 14, padding: '14px 18px', borderRadius: 2,
          borderLeft: `3px solid ${feedbackChoice.type === 'good' ? '#7aab55' : feedbackChoice.type === 'mid' ? '#c9a227' : '#d94a2f'}`,
          background: feedbackChoice.type === 'good' ? 'rgba(90, 140, 60, 0.12)' : feedbackChoice.type === 'mid' ? 'rgba(201, 162, 39, 0.12)' : 'rgba(200, 60, 40, 0.15)'
        }}>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 6, color: feedbackChoice.type === 'good' ? '#a5c576' : feedbackChoice.type === 'mid' ? '#e6b937' : '#f57c5e' }}>
            {feedbackChoice.label} · {feedbackChoice.score}/10
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.5, color: '#f5f1e8' }}>{feedbackChoice.feedback}</div>
          <button className="btn-ghost" onClick={nextTurn} style={{ marginTop: 12, padding: '8px 20px', fontSize: 11 }}>
            {isLastTurn ? 'See Debrief →' : 'Next Turn →'}
          </button>
        </div>
      )}
    </div>
  );
}

function DemoPage({ setPage }) {
  const [tab, setTab] = useState('drill');

  return (
    <div className="fade-in">
      <section className="hero" style={{ padding: '80px 0 40px' }}>
        <div className="container">
          <div className="hero-eyebrow">Try It Live</div>
          <h1 className="hero-title">Experience The <span className="accent">Gauntlet.</span></h1>
          <p className="hero-sub">Four interactive samples from the real app. Handle an objection. Roleplay a prospect. Learn a close. Take a call with a live countdown timer. This is exactly what your team gets, only better with full unlocked content.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container-narrow">
          {/* TABS */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap', borderBottom: '1px solid #2a2a22', paddingBottom: 8 }}>
            <button
              onClick={() => setTab('drill')}
              className="nav-link"
              style={{
                color: tab === 'drill' ? '#c9a227' : '#8a8775',
                borderBottom: tab === 'drill' ? '2px solid #c9a227' : '2px solid transparent',
                padding: '10px 4px',
                marginBottom: -9,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <Crosshair size={14} /> Objection Drill
            </button>
            <button
              onClick={() => setTab('roleplay')}
              className="nav-link"
              style={{
                color: tab === 'roleplay' ? '#c9a227' : '#8a8775',
                borderBottom: tab === 'roleplay' ? '2px solid #c9a227' : '2px solid transparent',
                padding: '10px 4px',
                marginBottom: -9,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <Target size={14} /> Roleplay
            </button>
            <button
              onClick={() => setTab('closes')}
              className="nav-link"
              style={{
                color: tab === 'closes' ? '#c9a227' : '#8a8775',
                borderBottom: tab === 'closes' ? '2px solid #c9a227' : '2px solid transparent',
                padding: '10px 4px',
                marginBottom: -9,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <BookOpen size={14} /> Closes Academy
            </button>
            <button
              onClick={() => setTab('boiler')}
              className="nav-link"
              style={{
                color: tab === 'boiler' ? '#c9a227' : '#8a8775',
                borderBottom: tab === 'boiler' ? '2px solid #c9a227' : '2px solid transparent',
                padding: '10px 4px',
                marginBottom: -9,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <Zap size={14} /> Boiler Room
            </button>
          </div>

          {tab === 'drill' && <DemoDrillCard />}
          {tab === 'roleplay' && <DemoRoleplayCard />}
          {tab === 'closes' && <DemoClosesCard />}
          {tab === 'boiler' && <DemoBoilerCard />}

          <div style={{ marginTop: 40, padding: 24, background: '#14140e', border: '1px solid #2a2a22', borderLeft: '3px solid #c9a227', borderRadius: 2 }}>
            <div className="mono-label gold" style={{ marginBottom: 8 }}>What Your Team Gets In The Full App</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginTop: 16 }}>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>8</span>Tour scenarios</div>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>8</span>Sit-down scenarios</div>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>8</span>Fair housing scenarios</div>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>5</span>Boiler Room calls</div>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>6</span>Prospect archetypes</div>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>18</span>Real objections</div>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>10</span>Master closes</div>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>12</span>Coach situations</div>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>4</span>Phone scenarios</div>
              <div style={{ fontSize: 13 }}><span className="display gold" style={{ fontSize: 18, marginRight: 6 }}>1</span>Real Gauntlet mode</div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container-narrow">
          <h2 className="cta-title">Ready For The Full Experience?</h2>
          <p style={{ color: '#a8a594', fontSize: 18, marginBottom: 32 }}>Get a live walkthrough with your team. Deploy to your properties within a week.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => setPage('contact')}>
              Request Full Access <ArrowRight size={16} />
            </button>
            <button className="btn-ghost" onClick={() => setPage('pricing')}>See Pricing</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// MAIN APP
// ============================================================================

export default function App() {
  const [page, setPage] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [page]);

  return (
    <>
      <style>{STYLES}</style>
      <div className="gauntlet-site">
        <Header page={page} setPage={setPage} />
        {page === 'home' && <HomePage setPage={setPage} />}
        {page === 'features' && <FeaturesPage setPage={setPage} />}
        {page === 'demo' && <DemoPage setPage={setPage} />}
        {page === 'pricing' && <PricingPage setPage={setPage} />}
        {page === 'about' && <AboutPage setPage={setPage} />}
        {page === 'contact' && <ContactPage />}
        <Footer setPage={setPage} />
      </div>
    </>
  );
}
