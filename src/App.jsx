import { useEffect, useRef, useState } from "react";
import "./App.css"
import logo from "./logo-solar.png"

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=85",
  panels: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80",
  rooftop: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=1200&q=80",
  farm: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&q=80",
  inverter: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=1200&q=80",
  future: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1920&q=80",
  earth: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80",
};


// ─── STYLES ───────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@700;800;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --sun:      #FFC107;
    --amber:    #FF9800;
    --gold:     #F59E0B;
    --solar:    #FFD54F;
    --coral:    #FF5722;
    --sky:      #29B6F6;
    --deep:     #08091A;
    --navy:     #0B0F2E;
    --panel:    #0D1535;
    --white:    #FFFFFF;
    --glass:    rgba(255,255,255,0.06);
    --glass-b:  rgba(255,255,255,0.12);
    --muted:    rgba(255,255,255,0.5);
    --light:    rgba(255,255,255,0.82);
    --r:        16px;
    --r-lg:     24px;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Inter', sans-serif;
    background: var(--deep);
    color: var(--white);
    overflow-x: hidden;
    line-height: 1.6;
  }

  /* ── Reveal ──────────────────────────────────────── */
  .rv { opacity:0; transform:translateY(36px); transition:opacity .65s ease,transform .65s ease; }
  .rv.fl { transform:translateX(-48px); }
  .rv.fr { transform:translateX(48px); }
  .rv.sc { transform:scale(.88); }
  .rv.on { opacity:1; transform:none; }
  .rv.d1{transition-delay:.08s} .rv.d2{transition-delay:.16s}
  .rv.d3{transition-delay:.24s} .rv.d4{transition-delay:.32s}
  .rv.d5{transition-delay:.40s}

  /* ── NAV ─────────────────────────────────────────── */
  nav {
    position:fixed; inset:0 0 auto 0; z-index:200;
    height:64px; padding:45px 56px;
    display:flex; align-items:center; justify-content:space-between;
    backdrop-filter:blur(24px) saturate(1.4);
    background:rgba(8,9,26,.7);
    border-bottom:1px solid rgba(255,193,7,.1);
    
  }
  .logo {
    display:flex; align-items:center; gap:10px;
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:1.2rem; color:var(--white); text-decoration:none;
  }
  .logo-sun {
    width:32px; height:32px; border-radius:50%;
    background:radial-gradient(circle at 35% 35%, var(--solar), var(--amber));
    box-shadow:0 0 18px rgba(255,193,7,.6);
    flex-shrink:0;
  }
  .logo span { color:var(--sun); }
  .nav-links { display:flex; gap:36px; list-style:none; }
  .nav-links a {
    color:var(--muted); text-decoration:none;
    font-size:.85rem; font-weight:500; letter-spacing:.3px;
    transition:color .2s;
  }
  .nav-links a:hover { color:var(--sun); }
  .nav-cta {
    background:var(--sun); color:var(--deep);
    padding:9px 22px; border-radius:100px;
    font-size:.85rem; font-weight:700; border:none; cursor:pointer;
    transition:background .2s, transform .2s;
  }
  .nav-cta:hover { background:var(--solar); transform:translateY(-1px); }

  /* ── HERO ────────────────────────────────────────── */
  .hero {
    position:relative; width:100%; height:100vh; min-height:720px;
    display:flex; align-items:flex-end;
    overflow:hidden;
  }
  .hero-bg {
    position:absolute; inset:0;
    background-image:url('${IMAGES.hero}');
    background-size:cover; background-position:center 30%;
    will-change:transform;
  }
  /* layered overlays – dark bottom, warm tint top-right like Sonar ref */
  .hero-ov1 {
    position:absolute; inset:0;
    background:linear-gradient(
      to bottom,
      rgba(8,9,26,.18) 0%,
      rgba(8,9,26,.55) 55%,
      rgba(8,9,26,.96) 100%
    );
  }
  .hero-ov2 {
    position:absolute; inset:0;
    background:radial-gradient(ellipse 60% 50% at 80% 20%,
      rgba(255,193,7,.18) 0%, transparent 70%);
  }

  /* large BG text like "SOLAR ENERGY" in Sonar ref */
  .hero-watermark {
    position:absolute; top:0; left:0; right:0;
    font-family:'Outfit',sans-serif; font-weight:900;
    font-size:clamp(5rem,14vw,16rem);
    line-height:.9; white-space:nowrap; overflow:hidden;
    color:rgba(255,255,255,.04);
    letter-spacing:-4px; pointer-events:none;
    padding-top:56px;
    user-select:none;
  }

  .hero-content {
    position:relative; z-index:2;
    width:100%; padding:0 56px 80px;
    display:grid; grid-template-columns:1fr 1fr;
    gap:48px; align-items:flex-end;
  }
  .hero-left {}
  .hero-tag {
    display:inline-flex; align-items:center; gap:8px;
    border:1px solid rgba(255,193,7,.35);
    background:rgba(255,193,7,.1);
    backdrop-filter:blur(8px);
    padding:6px 16px; border-radius:100px;
    font-size:.75rem; font-weight:600;
    letter-spacing:1.8px; text-transform:uppercase;
    color:var(--sun); margin-bottom:24px;
  }
  .hero-h1 {
    font-family:'Outfit',sans-serif; font-weight:900;
    font-size:clamp(2.8rem,6vw,5.5rem);
    line-height:1.0; letter-spacing:-2.5px;
    margin-bottom:24px;
  }
  .hero-h1 em {
    font-style:italic;
    background:linear-gradient(90deg,var(--sun),var(--coral));
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    background-clip:text;
  }
  .hero-p {
    font-size:1rem; color:var(--light); font-weight:300;
    line-height:1.75; max-width:520px; margin-bottom:36px;
  }
  .hero-btns { display:flex; gap:14px; align-items:center; }
  .btn-primary {
    display:inline-flex; align-items:center; gap:8px;
    background:var(--sun); color:var(--deep);
    padding:14px 32px; border-radius:100px;
    font-weight:700; font-size:.95rem; border:none; cursor:pointer;
    box-shadow:0 6px 28px rgba(255,193,7,.45);
    transition:transform .2s, box-shadow .2s;
  }
  .btn-primary:hover { transform:translateY(-3px); box-shadow:0 12px 36px rgba(255,193,7,.55); }
  .btn-ghost {
    display:inline-flex; align-items:center; gap:8px;
    background:transparent; color:var(--light);
    padding:14px 28px; border-radius:100px;
    font-weight:500; font-size:.95rem;
    border:1px solid var(--glass-b); cursor:pointer;
    transition:border-color .2s, color .2s;
  }
  .btn-ghost:hover { border-color:var(--sun); color:var(--sun); }

  /* stat pills – right side of hero (like Sonar's 35%/25%) */
  .hero-right {
    display:flex; flex-direction:column;
    align-items:flex-end; gap:16px;
  }
  .hero-stat-row { display:flex; gap:16px; }
  .stat-pill {
    background:rgba(255,255,255,.08);
    border:1px solid rgba(255,255,255,.14);
    backdrop-filter:blur(16px);
    border-radius:18px; padding:20px 28px;
    min-width:160px;
  }
  .stat-pill .big {
    font-family:'Outfit',sans-serif; font-weight:900;
    font-size:2.6rem; letter-spacing:-2px;
    color:var(--sun); line-height:1;
    margin-bottom:4px;
  }
  .stat-pill .lbl {
    font-size:.72rem; font-weight:500;
    color:var(--muted); text-transform:uppercase; letter-spacing:1px;
  }
  .hero-badges {
    display:flex; flex-wrap:wrap; gap:10px; justify-content:flex-end;
    margin-top:8px;
  }
  .hero-badge-item {
    display:flex; align-items:center; gap:7px;
    background:rgba(255,255,255,.07);
    border:1px solid rgba(255,255,255,.1);
    backdrop-filter:blur(8px);
    padding:8px 16px; border-radius:100px;
    font-size:.78rem; color:var(--light); font-weight:500;
  }
  .badge-dot {
    width:7px; height:7px; border-radius:50%;
    background:var(--sun); flex-shrink:0;
    box-shadow:0 0 6px var(--sun);
  }

  /* scroll indicator */
  .hero-scroll {
    position:absolute; bottom:36px; right:56px;
    display:flex; align-items:center; gap:12px;
    color:var(--muted); font-size:.72rem; letter-spacing:1.5px;
    text-transform:uppercase;
    animation:float 2.2s ease-in-out infinite;
  }
  @keyframes float {
    0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)}
  }
  .scroll-bar {
    width:40px; height:1px;
    background:linear-gradient(90deg,var(--sun),transparent);
  }

  /* ── BAND ────────────────────────────────────────── */
  .band {
    width:100%; padding:22px 56px;
    background:rgba(255,193,7,.06);
    border-top:1px solid rgba(255,193,7,.12);
    border-bottom:1px solid rgba(255,193,7,.12);
    display:flex; align-items:center; gap:48px;
    overflow:hidden;
  }
  .band-label {
    font-size:.7rem; font-weight:700; letter-spacing:2px;
    text-transform:uppercase; color:var(--muted); white-space:nowrap; flex-shrink:0;
  }
  .band-items {
    display:flex; gap:40px; align-items:center; flex-wrap:wrap;
  }
  .band-item {
    font-size:.82rem; color:rgba(255,255,255,.35); font-weight:500;
    letter-spacing:.5px; white-space:nowrap;
  }

  /* ── SECTION BASE ─────────────────────────────────── */
  .sec {
    width:100%; padding:100px 56px;
  }
  .sec-alt { background:var(--panel); }
  .sec-dark { background:var(--navy); }

  .ey {
    display:inline-flex; align-items:center; gap:10px;
    font-size:.72rem; font-weight:700; letter-spacing:2.5px;
    text-transform:uppercase; color:var(--sun);
    margin-bottom:14px;
  }
  .ey::before {
    content:''; width:24px; height:2px; background:var(--sun);
  }
  h2.sh {
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:clamp(1.9rem,3.5vw,2.9rem);
    letter-spacing:-1.5px; line-height:1.1;
    margin-bottom:18px;
  }
  .sd {
    font-size:.98rem; color:var(--light);
    font-weight:300; line-height:1.75;
    max-width:580px;
   
  }

  .subTi{
   display:flex;
    justify-content:center;
    align-itens:center;
    margin: 0 auto;
  }

  /* ── WHAT IS ─────────────────────────────────────── */
  .what-grid {
    display:grid; grid-template-columns:1fr 1fr;
    gap:80px; align-items:center; margin-top:56px;
  }
  .what-img-wrap {
    position:relative; border-radius:var(--r-lg); overflow:hidden;
    aspect-ratio:4/3;
  }
  .what-img-wrap img {
    width:100%; height:100%; object-fit:cover;
    transition:transform .6s ease;
  }
  .what-img-wrap:hover img { transform:scale(1.04); }
  .what-img-overlay {
    position:absolute; inset:0;
    background:linear-gradient(to top, rgba(8,9,26,.6) 0%, transparent 50%);
  }
  .what-img-badge {
    position:absolute; bottom:20px; left:20px;
    background:rgba(255,193,7,.15); border:1px solid rgba(255,193,7,.3);
    backdrop-filter:blur(10px);
    padding:10px 18px; border-radius:12px;
    display:flex; align-items:center; gap:8px;
  }
  .what-img-badge .wnum {
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:1.5rem; color:var(--sun); letter-spacing:-1px;
  }
  .what-img-badge .wtxt {
    font-size:.72rem; color:var(--light); line-height:1.3;
  }
  .chips { display:flex; flex-wrap:wrap; gap:10px; margin-top:28px; }
  .chip {
    padding:6px 16px; border-radius:100px;
    font-size:.8rem; font-weight:500; border:1px solid var(--glass-b);
    color:var(--light); background:var(--glass);
  }
  .chip.hl { border-color:rgba(255,193,7,.35); color:var(--sun); background:rgba(255,193,7,.08); }

  /* ── HOW IT WORKS ────────────────────────────────── */
  .how-head {
    display:grid; grid-template-columns:1fr 1fr;
    gap:40px; align-items:flex-start; margin-bottom:56px;
  }
  .steps {
    display:grid; grid-template-columns:repeat(5,1fr);
    gap:0; position:relative;
  }
  .steps::before {
    content:'';
    position:absolute; top:32px; left:10%; right:10%; height:1px;
    background:linear-gradient(90deg,transparent,rgba(255,193,7,.3),transparent);
  }
  .step {
    padding:0 12px;
    display:flex; flex-direction:column; align-items:center;
    text-align:center;
    transition:transform .3s;
  }
  .step:hover { transform:translateY(-6px); }
  .step-num {
    width:64px; height:64px; border-radius:50%;
    background:radial-gradient(circle at 30% 30%, var(--solar), var(--amber));
    box-shadow:0 4px 20px rgba(255,193,7,.4);
    display:flex; align-items:center; justify-content:center;
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:1.5rem; color:var(--deep);
    margin-bottom:20px; flex-shrink:0;
    position:relative; z-index:1;
  }
  .step-ico { font-size:1.6rem; margin-bottom:10px; }
  .step h3 {
    font-size:.88rem; font-weight:700;
    margin-bottom:8px; color:var(--white);
  }
  .step p { font-size:.78rem; color:var(--muted); line-height:1.55; }

  /* ── STRUCTURE ───────────────────────────────────── */
  .inst-grid {
    display:grid; grid-template-columns:repeat(4,1fr);
    gap:20px; margin-top:56px;
  }
  .inst-card {
    border-radius:var(--r); overflow:hidden;
    border:1px solid var(--glass-b);
    transition:transform .3s, box-shadow .3s;
    background:var(--glass);
  }
  .inst-card:hover {
    transform:translateY(-6px);
    box-shadow:0 20px 50px rgba(0,0,0,.5);
  }
  .inst-img { aspect-ratio:3/2; overflow:hidden; }
  .inst-img img { width:100%; height:100%; object-fit:cover; transition:transform .5s; }
  .inst-card:hover .inst-img img { transform:scale(1.07); }
  .inst-body { padding:20px 22px; }
  .inst-tag {
    display:inline-block; padding:3px 11px; border-radius:100px;
    font-size:.67rem; font-weight:700; letter-spacing:1.2px;
    text-transform:uppercase;
    background:rgba(255,193,7,.12); color:var(--sun);
    margin-bottom:10px;
  }
  .inst-body h3 { font-size:1rem; font-weight:700; margin-bottom:7px; }
  .inst-body p { font-size:.8rem; color:var(--muted); line-height:1.6; }

  /* ── PROS CONS ───────────────────────────────────── */
  .pc-grid {
    display:grid; grid-template-columns:1fr 1fr;
    gap:28px; margin-top:56px;
  }
  .pc-col {
    border-radius:var(--r-lg); padding:44px 40px;
    backdrop-filter:blur(10px);
  }
  .pc-pro {
    background:linear-gradient(135deg,rgba(34,197,94,.08),rgba(34,197,94,.03));
    border:1px solid rgba(34,197,94,.2);
    border-top:3px solid #22C55E;
  }
  .pc-con {
    background:linear-gradient(135deg,rgba(255,87,34,.08),rgba(255,87,34,.03));
    border:1px solid rgba(255,87,34,.2);
    border-top:3px solid var(--coral);
  }
  .pc-head {
    display:flex; align-items:center; gap:12px; margin-bottom:28px;
  }
  .pc-ico {
    width:40px; height:40px; border-radius:10px;
    display:flex; align-items:center; justify-content:center;
    font-size:1.1rem;
  }
  .pc-pro .pc-ico { background:rgba(34,197,94,.15); }
  .pc-con .pc-ico { background:rgba(255,87,34,.15); }
  .pc-head h3 {
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:1.35rem; letter-spacing:-.5px;
  }
  .pc-list { list-style:none; display:flex; flex-direction:column; gap:14px; }
  .pc-list li {
    display:flex; align-items:flex-start; gap:10px;
    font-size:.88rem; color:var(--light); line-height:1.5;
  }
  .pc-dot {
    width:7px; height:7px; border-radius:50%; flex-shrink:0; margin-top:6px;
  }
  .pc-pro .pc-dot { background:#22C55E; }
  .pc-con .pc-dot { background:var(--coral); }

  /* ── CURIOSITIES ─────────────────────────────────── */
  .curio-grid {
    display:grid; grid-template-columns:repeat(3,1fr);
    gap:22px; margin-top:56px;
  }
  .curio-card {
    border-radius:var(--r); padding:34px 28px;
    background:var(--glass); border:1px solid var(--glass-b);
    backdrop-filter:blur(10px); position:relative; overflow:hidden;
    transition:transform .3s, border-color .3s;
  }
  .curio-card:hover {
    transform:translateY(-5px);
    border-color:rgba(255,193,7,.3);
  }
  .curio-card::after {
    content:''; position:absolute; top:-60px; right:-60px;
    width:160px; height:160px; border-radius:50%;
    background:radial-gradient(circle,rgba(255,193,7,.1),transparent 70%);
    pointer-events:none;
  }
  .curio-num {
    font-family:'Outfit',sans-serif; font-weight:900;
    font-size:2.8rem; letter-spacing:-2.5px;
    background:linear-gradient(90deg,var(--sun),var(--coral));
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    background-clip:text; line-height:1; margin-bottom:6px;
  }
  .curio-lbl {
    font-size:.68rem; font-weight:700; letter-spacing:1.8px;
    text-transform:uppercase; color:var(--muted); margin-bottom:12px;
  }
  .curio-card p { font-size:.84rem; color:var(--light); line-height:1.65; }

  /* ── CONCLUSION ──────────────────────────────────── */
  .concl {
    position:relative; width:100%; overflow:hidden;
    min-height:600px; display:flex; align-items:center;
  }
  .concl-bg {
    position:absolute; inset:0;
    background-image:url('${IMAGES.future}');
    background-size:cover; background-position:center;
    opacity:40%;
  }
  .concl-ov {
    position:absolute; inset:0;
    background:linear-gradient(
      105deg,
      rgba(8,9,26,.97) 0%,
      rgba(11,15,46,.9) 45%,
      rgba(255,87,34,.2) 100%
    );
  }
  .concl-content {
    position:relative; z-index:2;
    width:100%; padding:100px 56px;
    display:grid; grid-template-columns:1.1fr 1fr;
    gap:80px; align-items:center;
  }
  .concl-left h2 {
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:clamp(2rem,3.5vw,3rem);
    letter-spacing:-1.5px; line-height:1.1; margin-bottom:20px;
  }
  .concl-left p {
    font-size:.95rem; color:var(--light);
    font-weight:300; line-height:1.75; margin-bottom:14px;
  }
  .concl-stats {
    display:grid; grid-template-columns:1fr 1fr;
    gap:20px;
  }
  .cs {
    background:rgba(255,193,7,.08);
    border:1px solid rgba(255,193,7,.2);
    border-radius:var(--r);
    padding:24px 22px;
  }
  .cs .n {
    font-family:'Outfit',sans-serif; font-weight:900;
    font-size:2rem; letter-spacing:-1.5px;
    background:linear-gradient(90deg,var(--sun),var(--coral));
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    background-clip:text; line-height:1; margin-bottom:6px;
  }
  .cs .l {
    font-size:.72rem; color:var(--muted);
    text-transform:uppercase; letter-spacing:1.2px; font-weight:600;
  }

  /* ── FOOTER ──────────────────────────────────────── */
  footer {
    width:100%; padding:28px 56px;
    background:rgba(5,6,14,.98);
    border-top:1px solid rgba(255,193,7,.1);
    display:flex; align-items:center; justify-content:space-between;
    flex-wrap:wrap; gap:12px;
  }
  .f-logo {
    display:flex; align-items:center; gap:10px;
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:1.05rem; color:var(--white);
  }
  .f-sun {
    width:26px; height:26px; border-radius:50%;
    background:radial-gradient(circle at 35% 35%,var(--solar),var(--amber));
    box-shadow:0 0 12px rgba(255,193,7,.5);
  }
  .f-sun span { color:var(--sun); }
  footer p { font-size:.8rem; color:var(--muted); }

  /* ── SUN GLOW divider ────────────────────────────── */
  .glow-div {
    width:100%; height:1px;
    background:linear-gradient(90deg,transparent,rgba(255,193,7,.25),transparent);
  }

  /* ── SOLAR RAYS decoration ───────────────────────── */
  .rays {
    position:absolute; width:480px; height:480px;
    pointer-events:none; opacity:.07;
  }

  /* ── MOBILE ──────────────────────────────────────── */
  @media(max-width:900px) {
    nav { padding:0 20px; }
    .nav-links,.nav-cta { display:none; }
    .hero-content { grid-template-columns:1fr; padding:0 24px 64px; }
    .hero-right { display:none; }
    .hero-h1 { font-size:clamp(2.4rem,8vw,4rem); }
    .sec { padding:72px 24px; }
    .band { padding:18px 24px; }
    .what-grid { grid-template-columns:1fr; gap:40px; }
    .how-head { grid-template-columns:1fr; }
    .steps { grid-template-columns:1fr 1fr; gap:24px; }
    .steps::before { display:none; }
    .inst-grid { grid-template-columns:1fr 1fr; }
    .pc-grid { grid-template-columns:1fr; }
    .curio-grid { grid-template-columns:1fr 1fr; }
    .concl-content { grid-template-columns:1fr; padding:72px 24px; }
    footer { padding:24px; flex-direction:column; text-align:center; }
  }
  @media(max-width:540px) {
    .inst-grid,.curio-grid,.steps { grid-template-columns:1fr; }
  }
/* ── QUIZ ────────────────────────────────────────── */
  .quiz-wrap {
    width:100%; padding:100px 56px;
    background:var(--panel);
    position:relative; overflow:hidden;
  }
  .quiz-wrap::before {
    content:'';
    position:absolute; top:-120px; right:-120px;
    width:500px; height:500px; border-radius:50%;
    background:radial-gradient(circle,rgba(255,193,7,.07),transparent 70%);
    pointer-events:none;
  }
  .quiz-wrap::after {
    content:'';
    position:absolute; bottom:-80px; left:-80px;
    width:360px; height:360px; border-radius:50%;
    background:radial-gradient(circle,rgba(255,87,34,.05),transparent 70%);
    pointer-events:none;
  }
  .quiz-inner { max-width:860px; margin:0 auto; position:relative; z-index:1; }
 
  /* progress bar */
  .qz-progress-track {
    width:100%; height:4px; background:rgba(255,255,255,.08);
    border-radius:100px; margin-bottom:40px; overflow:hidden;
  }
  .qz-progress-fill {
    height:100%;
    background:linear-gradient(90deg,var(--sun),var(--coral));
    border-radius:100px;
    transition:width .5s cubic-bezier(.4,0,.2,1);
  }
  .qz-meta {
    display:flex; justify-content:space-between; align-items:center;
    margin-bottom:12px;
  }
  .qz-counter {
    font-size:.75rem; font-weight:700; letter-spacing:2px;
    text-transform:uppercase; color:var(--sun);
  }
  .qz-score-live {
    display:flex; align-items:center; gap:8px;
    font-size:.78rem; font-weight:600; color:var(--muted);
  }
  .qz-score-dot { width:7px; height:7px; border-radius:50%; background:#22C55E; }
 
  /* question card */
  .qz-card {
    background:rgba(255,255,255,.04);
    border:1px solid rgba(255,255,255,.1);
    border-radius:24px; padding:48px 52px;
    backdrop-filter:blur(12px);
    transition:transform .3s ease;
  }
  .qz-q-num {
    display:inline-block;
    background:linear-gradient(135deg,var(--sun),var(--amber));
    color:var(--deep);
    font-family:'Outfit',sans-serif; font-weight:900;
    font-size:.8rem; padding:5px 14px; border-radius:100px;
    letter-spacing:.5px; margin-bottom:20px;
  }
  .qz-question {
    font-family:'Outfit',sans-serif; font-weight:700;
    font-size:clamp(1.15rem,2.5vw,1.55rem);
    line-height:1.35; letter-spacing:-.5px;
    color:var(--white); margin-bottom:36px;
  }
 
  /* V/F buttons */
  .qz-btns {
    display:grid; grid-template-columns:1fr 1fr; gap:16px;
    margin-bottom:32px;
  }
  .qz-btn {
    display:flex; align-items:center; justify-content:center; gap:12px;
    padding:20px 28px; border-radius:16px; border:2px solid transparent;
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:1.05rem; cursor:pointer;
    transition:all .22s ease; letter-spacing:.3px;
    position:relative; overflow:hidden;
  }
  .qz-btn::before {
    content:''; position:absolute; inset:0;
    opacity:0; transition:opacity .22s;
  }
  .qz-btn-v {
    background:rgba(34,197,94,.1);
    border-color:rgba(34,197,94,.3);
    color:#4ADE80;
  }
  .qz-btn-v:hover:not(:disabled) {
    background:rgba(34,197,94,.18);
    border-color:#22C55E;
    transform:translateY(-2px);
    box-shadow:0 8px 24px rgba(34,197,94,.2);
  }
  .qz-btn-f {
    background:rgba(239,68,68,.1);
    border-color:rgba(239,68,68,.3);
    color:#F87171;
  }
  .qz-btn-f:hover:not(:disabled) {
    background:rgba(239,68,68,.18);
    border-color:#EF4444;
    transform:translateY(-2px);
    box-shadow:0 8px 24px rgba(239,68,68,.2);
  }
  .qz-btn:disabled { cursor:default; transform:none !important; }
 
  /* selected states */
  .qz-btn.selected-correct {
    background:rgba(34,197,94,.22);
    border-color:#22C55E;
    box-shadow:0 0 0 3px rgba(34,197,94,.15);
    color:#4ADE80;
  }
  .qz-btn.selected-wrong {
    background:rgba(239,68,68,.22);
    border-color:#EF4444;
    box-shadow:0 0 0 3px rgba(239,68,68,.15);
    color:#F87171;
  }
  .qz-btn.correct-reveal {
    background:rgba(34,197,94,.15);
    border-color:rgba(34,197,94,.5);
    color:#4ADE80;
  }
 
  /* explanation box */
  .qz-explain {
    border-radius:14px; padding:20px 24px;
    display:flex; gap:14px; align-items:flex-start;
    animation:slideUp .35s ease;
    margin-bottom:28px;
  }
  @keyframes slideUp {
    from { opacity:0; transform:translateY(12px); }
    to   { opacity:1; transform:translateY(0); }
  }
  .qz-explain.correct-exp {
    background:rgba(34,197,94,.1);
    border:1px solid rgba(34,197,94,.25);
  }
  .qz-explain.wrong-exp {
    background:rgba(239,68,68,.1);
    border:1px solid rgba(239,68,68,.25);
  }
  .qz-exp-icon {
    font-size:1.4rem; flex-shrink:0; margin-top:1px;
  }
  .qz-explain .qz-verdict {
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:1rem; margin-bottom:4px;
  }
  .qz-explain .qz-exp-text {
    font-size:.88rem; color:var(--light); line-height:1.65;
  }
 
  /* next button */
  .qz-next {
    display:flex; align-items:center; gap:10px;
    background:linear-gradient(90deg,var(--sun),var(--amber));
    color:var(--deep);
    padding:14px 32px; border-radius:100px;
    font-family:'Outfit',sans-serif; font-weight:800;
    font-size:.95rem; border:none; cursor:pointer;
    box-shadow:0 6px 24px rgba(255,193,7,.4);
    transition:transform .2s, box-shadow .2s;
    margin-left:auto; display:flex;
  }
  .qz-next:hover {
    transform:translateY(-2px);
    box-shadow:0 10px 32px rgba(255,193,7,.5);
  }
 
  /* result screen */
  .qz-result {
    text-align:center; padding:16px 0;
    animation:slideUp .5s ease;
  }
  .qz-sun-big {
    font-size:5rem; margin-bottom:12px; line-height:1;
    animation:pulse 2s ease-in-out infinite;
  }
  @keyframes pulse {
    0%,100%{ filter:drop-shadow(0 0 12px rgba(255,193,7,.5)); }
    50%{ filter:drop-shadow(0 0 28px rgba(255,193,7,.9)); }
  }
  .qz-result h2 {
    font-family:'Outfit',sans-serif; font-weight:900;
    font-size:clamp(1.8rem,4vw,2.8rem);
    letter-spacing:-1.5px; line-height:1.1; margin-bottom:12px;
  }
  .qz-result .score-display {
    font-family:'Outfit',sans-serif; font-weight:900;
    font-size:clamp(3rem,8vw,6rem);
    letter-spacing:-4px; line-height:1;
    background:linear-gradient(90deg,var(--sun),var(--coral));
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    background-clip:text; margin:20px 0;
  }
  .qz-result .score-sub {
    font-size:1rem; color:var(--muted); margin-bottom:32px;
  }
  .qz-result .feedback-msg {
    font-size:1.05rem; color:var(--light); line-height:1.7;
    max-width:520px; margin:0 auto 36px; font-weight:300;
  }
  .qz-stars {
    display:flex; justify-content:center; gap:8px;
    font-size:2rem; margin-bottom:24px;
  }
  .qz-restart {
    display:inline-flex; align-items:center; gap:8px;
    background:var(--glass); border:1px solid var(--glass-b);
    color:var(--light); padding:13px 28px; border-radius:100px;
    font-weight:600; font-size:.9rem; cursor:pointer;
    transition:border-color .2s, color .2s;
    margin-top:8px;
  }
  .qz-restart:hover { border-color:var(--sun); color:var(--sun); }
  .qz-review {
    margin-top:48px; text-align:left;
    display:grid; grid-template-columns:1fr 1fr; gap:14px;
  }
  .qz-rev-item {
    display:flex; align-items:center; gap:10px;
    background:var(--glass); border:1px solid var(--glass-b);
    border-radius:12px; padding:14px 18px;
    font-size:.82rem; color:var(--light); line-height:1.4;
  }
  .qz-rev-icon { font-size:1.1rem; flex-shrink:0; }
 
  @media(max-width:900px) {
    .quiz-wrap { padding:72px 24px; }
    .qz-card { padding:32px 24px; }
    .qz-review { grid-template-columns:1fr; }
  }
`;


// ─── Hooks ────────────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("on")),
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useParallax(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const h = () => { el.style.transform = `scale(1.08) translateY(${window.scrollY * 0.22}px)`; };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, [ref]);
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const STEPS = [
  { ico: "☀️", title: "Incidência Solar", desc: "Fótons da luz solar atingem a superfície dos painéis fotovoltaicos." },
  { ico: "⚡", title: "Efeito Fotovoltaico", desc: "O silício nas células absorve os fótons e libera elétrons livres, gerando corrente." },
  { ico: "🔄", title: "Inversão CC→CA", desc: "O inversor transforma a corrente contínua em corrente alternada utilizável." },
  { ico: "🏠", title: "Distribuição", desc: "A energia alimenta aparelhos elétricos e o excedente vai à rede pública." },
  { ico: "📊", title: "Crédito Energético", desc: "O excesso gera créditos na conta de luz via sistema de compensação da ANEEL." },
];

const INSTALL = [
  { img: IMAGES.panels, tag: "Componente", title: "Painéis Fotovoltaicos", desc: "Células de silício com 15–22% de eficiência e vida útil de 25+ anos." },
  { img: IMAGES.inverter, tag: "Equipamento", title: "Inversores Solares", desc: "Convertem CC em CA. Modelos string, microinversores ou híbridos." },
  { img: IMAGES.rooftop, tag: "Residencial", title: "Telhados e Comércios", desc: "Orientação norte-sul e inclinação 20–35° maximizam a captação no Brasil." },
  { img: IMAGES.farm, tag: "Industrial", title: "Usinas Fotovoltaicas", desc: "Parques solares em escala GW abastecem cidades inteiras." },
];

const PROS = [
  "Energia 100% renovável e inesgotável",
  "Redução de até 95% na conta de luz",
  "Retorno do investimento em 4–7 anos",
  "Valorização do imóvel em até 10%",
  "Zero emissão de carbono na operação",
  "Baixíssima manutenção após instalação",
  "Independência da rede elétrica",
];

const CONS = [
  "Custo inicial de instalação elevado",
  "Dependência da irradiação solar local",
  "Geração reduzida em dias nublados",
  "Necessita de área física disponível",
  "Armazenamento em baterias ainda caro",
  "Descarte das células exige cuidado ambiental",
];

const CURIO = [
  { n: "173.000 TW", l: "Potencial Solar", t: "A Terra recebe 173 mil terawatts do Sol — 10.000 vezes mais do que toda a humanidade consome atualmente." },
  { n: "1,5h", l: "Para o Mundo", t: "Em apenas 90 minutos, a energia solar que chega à Terra supriria o consumo mundial por um ano inteiro." },
  { n: "30%/ano", l: "Crescimento", t: "A capacidade solar global cresce ~30% ao ano, sendo a fonte de energia que mais se expande no planeta." },
  { n: ">25 anos", l: "Vida Útil", t: "Painéis modernos mantêm 80% da eficiência após 25 anos e podem operar por até 40 anos com boa manutenção." },
  { n: "7%", l: "Energia Global", t: "Em 2024, solar já responde por 7% da geração elétrica mundial, com meta de 25% até 2030 pela IEA." },
  { n: "0 CO₂", l: "Na Operação", t: "Cada kW instalado evita ~0,5 tonelada de CO₂/ano — equivalente a plantar 25 árvores anualmente." },
];


const QUIZ = [
  {
    q: "A energia solar fotovoltaica converte a luz do sol diretamente em eletricidade.",
    answer: true,
    trueExp: "Correto! O efeito fotovoltaico acontece quando os fótons da luz solar atingem as células de silício dos painéis e liberam elétrons, gerando corrente elétrica contínua (CC) — que depois é convertida em corrente alternada (CA) pelo inversor.",
    falseExp: "Na verdade, isso é verdade. O efeito fotovoltaico converte luz diretamente em eletricidade, sem precisar de calor nem de combustão — por isso é uma fonte tão limpa e silenciosa.",
  },
  {
    q: "O Brasil é um dos países com menor potencial solar do mundo, por estar longe do equador.",
    answer: false,
    trueExp: "Na verdade, essa afirmação está errada. O Brasil, por estar em uma região tropical e próximo ao equador, recebe em média mais de 5 kWh/m² por dia — um dos índices mais altos do planeta, superior até ao de países como Alemanha e Espanha.",
    falseExp: "Correto! O Brasil está entre os países com MAIOR potencial solar do mundo. Por estar em zona tropical, recebe alta irradiação solar em praticamente todo o território, tornando-se um dos maiores mercados de energia solar.",
  },
  {
    q: "Um painel solar consegue gerar eletricidade mesmo em dias nublados, porém com eficiência reduzida.",
    answer: true,
    trueExp: "Verdade! Painéis fotovoltaicos conseguem aproveitar a luz difusa que atravessa as nuvens. A eficiência pode cair para 10% a 25% do normal, mas a geração não para completamente — o sol continua emitindo radiação mesmo por trás das nuvens.",
    falseExp: "Na verdade, isso é correto. Painéis solares continuam gerando energia em dias nublados, usando a luz difusa. A eficiência cai bastante, mas não vai a zero — o que significa que o sistema ainda contribui com energia mesmo nesses dias.",
  },
  {
    q: "A vida útil de um painel solar moderno é de apenas 5 anos, pois as células se desgastam rapidamente.",
    answer: false,
    trueExp: "Essa afirmação está incorreta. Painéis fotovoltaicos modernos têm garantia de fábrica de 25 anos e podem durar até 40 anos. Após 25 anos, mantêm em torno de 80% da eficiência original — um desempenho excelente para qualquer equipamento.",
    falseExp: "Exato! Painéis solares modernos são muito duráveis. Com garantia de 25 anos pelos fabricantes e vida útil que pode chegar a 40 anos, eles são um dos equipamentos com melhor relação custo-benefício no longo prazo.",
  },
  {
    q: "O inversor solar é o equipamento responsável por transformar a corrente contínua dos painéis em corrente alternada para uso doméstico.",
    answer: true,
    trueExp: "Perfeito! O inversor é o 'coração' do sistema fotovoltaico. Os painéis geram corrente contínua (CC), mas os aparelhos domésticos e a rede elétrica funcionam com corrente alternada (CA). O inversor faz essa conversão de forma eficiente, com perdas geralmente inferiores a 5%.",
    falseExp: "Na verdade, essa é exatamente a função do inversor! Sem ele, a energia gerada pelos painéis não poderia ser usada nos aparelhos domésticos nem injetada na rede elétrica, pois os painéis produzem CC e os equipamentos precisam de CA.",
  },
  {
    q: "Em apenas 1 hora e meia, o Sol envia à Terra energia suficiente para suprir o consumo humano mundial por um ano inteiro.",
    answer: true,
    trueExp: "Impressionante, mas verdadeiro! A Terra recebe 173.000 terawatts de energia solar continuamente. Isso equivale a abastecer todo o consumo humano do planeta por um ano em apenas 90 minutos — o que mostra o enorme potencial inexplorado dessa fonte.",
    falseExp: "Surpreendentemente, isso é verdade! O Sol irradia uma quantidade absurda de energia: a Terra recebe 173 mil terawatts constantemente. Em 1 hora e meia, já chega mais energia do que toda a humanidade consome em 365 dias.",
  },
  {
    q: "Instalar painéis solares valoriza o imóvel, tornando-o mais atrativo no mercado imobiliário.",
    answer: true,
    trueExp: "Correto! Estudos mostram que imóveis com sistema solar instalado podem valer até 10% a mais do que imóveis similares sem o sistema. Além disso, vendem até 20% mais rápido, pois compradores enxergam a economia futura na conta de energia como um benefício concreto.",
    falseExp: "Na verdade, isso é verdade. Imóveis com energia solar são mais valorizados no mercado — podem custar até 10% a mais e vender mais rápido, pois a economia na conta de luz é um benefício real e duradouro que os compradores levam em conta.",
  },
  {
    q: "A geração de energia solar não produz nenhuma emissão de CO₂ durante o seu funcionamento, contribuindo para reduzir as mudanças climáticas.",
    answer: true,
    trueExp: "Verdade! Durante a operação, os painéis solares não emitem absolutamente nenhum gás de efeito estufa. Cada kW instalado evita cerca de 0,5 tonelada de CO₂ por ano — equivalente a plantar 25 árvores. Ao longo de 25 anos, um sistema residencial típico evita mais de 30 toneladas de CO₂.",
    falseExp: "Na verdade, isso é correto. A operação de painéis solares é completamente limpa — zero emissão de CO₂, zero ruído, zero poluição. Embora haja emissões na fabricação dos painéis, o 'tempo de retorno energético' é de apenas 1 a 3 anos, e depois disso tudo é ganho para o clima.",
  },
];

// ─── Quiz Component ───────────────────────────────────────────────────────────
function Quiz() {
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState(null); // null | true | false
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [history, setHistory] = useState([]); // {correct: bool}[]

  const q = QUIZ[current];
  const progress = ((current) / QUIZ.length) * 100;

  function handleAnswer(choice) {
    if (answered !== null) return;
    const correct = choice === q.answer;
    setAnswered(choice);
    if (correct) setScore(s => s + 1);
    setHistory(h => [...h, { correct }]);
  }

  function handleNext() {
    if (current + 1 >= QUIZ.length) {
      setDone(true);
    } else {
      setCurrent(c => c + 1);
      setAnswered(null);
    }
  }

  function handleRestart() {
    setCurrent(0);
    setAnswered(null);
    setScore(0);
    setDone(false);
    setHistory([]);
  }

  const stars = score <= 2 ? 1 : score <= 4 ? 2 : score <= 6 ? 3 : score <= 7 ? 4 : 5;
  const feedbacks = [
    "Continue estudando! Cada pergunta errada é uma oportunidade de aprender algo novo sobre energia solar. ☀️",
    "Bom começo! Você absorveu parte do conteúdo. Revise as seções e tente novamente!",
    "Nada mal! Você tem um bom conhecimento sobre energia solar. Continue explorando o tema!",
    "Muito bem! Você demonstrou um ótimo domínio sobre energia solar. Parabéns!",
    "Incrível! Você é um expert em energia solar! Pode ensinar os outros! 🌟",
  ];

  const userAnsweredTrue = answered === true;
  const userAnsweredFalse = answered === false;
  const wasCorrect = answered !== null && answered === q.answer;

  if (done) {
    return (
      <div className="qz-result">
        <div className="qz-sun-big">☀️</div>
        <h2>Quiz Concluído!</h2>
        <div className="score-display">{score}/{QUIZ.length}</div>
        <p className="score-sub">perguntas corretas</p>
        <div className="qz-stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} style={{ opacity: i < stars ? 1 : 0.2 }}>⭐</span>
          ))}
        </div>
        <p className="feedback-msg">{feedbacks[stars - 1]}</p>
        <button className="btn-primary" onClick={handleRestart} style={{ margin: "0 auto", display: "flex" }}>
          🔄 Tentar Novamente
        </button>
        <div className="qz-review">
          {QUIZ.map((qq, i) => (
            <div className="qz-rev-item" key={i}>
              <span className="qz-rev-icon">{history[i]?.correct ? "✅" : "❌"}</span>
              <span>{qq.q.length > 72 ? qq.q.slice(0, 72) + "…" : qq.q}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* meta row */}
      <div className="qz-meta">
        <span className="qz-counter">Pergunta {current + 1} de {QUIZ.length}</span>
        <div className="qz-score-live">
          <span className="qz-score-dot" />
          {score} {score === 1 ? "acerto" : "acertos"} até agora
        </div>
      </div>

      {/* progress */}
      <div className="qz-progress-track">
        <div className="qz-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* card */}
      <div className="qz-card">
        <div className="qz-q-num">Verdadeiro ou Falso?</div>
        <p className="qz-question">{q.q}</p>

        {/* V/F buttons */}
        <div className="qz-btns">
          <button
            className={`qz-btn qz-btn-v${answered !== null
                ? userAnsweredTrue
                  ? wasCorrect ? " selected-correct" : " selected-wrong"
                  : q.answer === true ? " correct-reveal" : ""
                : ""
              }`}
            onClick={() => handleAnswer(true)}
            disabled={answered !== null}
          >
            <span style={{ fontSize: "1.3rem" }}>✓</span>
            Verdadeiro
          </button>
          <button
            className={`qz-btn qz-btn-f${answered !== null
                ? userAnsweredFalse
                  ? wasCorrect ? " selected-correct" : " selected-wrong"
                  : q.answer === false ? " correct-reveal" : ""
                : ""
              }`}
            onClick={() => handleAnswer(false)}
            disabled={answered !== null}
          >
            <span style={{ fontSize: "1.3rem" }}>✗</span>
            Falso
          </button>
        </div>

        {/* explanation */}
        {answered !== null && (
          <div className={`qz-explain ${wasCorrect ? "correct-exp" : "wrong-exp"}`}>
            <span className="qz-exp-icon">{wasCorrect ? "🎉" : "💡"}</span>
            <div>
              <div className="qz-verdict" style={{ color: wasCorrect ? "#4ADE80" : "#F87171" }}>
                {wasCorrect ? "Resposta correta!" : "Resposta incorreta!"}
              </div>
              <p className="qz-exp-text">
                {answered === true ? q.trueExp : q.falseExp}
              </p>
            </div>
          </div>
        )}

        {/* next */}
        {answered !== null && (
          <button className="qz-next" onClick={handleNext} style={{ display: "flex", marginLeft: "auto" }}>
            {current + 1 >= QUIZ.length ? "Ver resultado 🏆" : "Próxima pergunta →"}
          </button>
        )}
      </div>
    </>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function EnergiasSolar() {
  const bgRef = useRef(null);


  useParallax(bgRef);
  useReveal();

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });



  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* ── NAV ── */}
      <nav>
        <div className="logo">
          {/* <div className="logo-sun" /> */}
          <img className="logoImg" src={logo} alt="" />
        </div>
        <ul className="nav-links">
          {[["O que é", "o-que-e"], ["Como Funciona", "como-funciona"], ["Estrutura", "estrutura"], ["Vantagens", "vantagens"], ["Curiosidades", "curiosidades"]].map(([l, id]) => (
            <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id) }}>{l}</a></li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => go("o-que-e")}>Explorar ↓</button>
      </nav>

      {/* ── HERO ── */}
      <div className="hero">
        <div ref={bgRef} className="hero-bg" />
        <div className="hero-ov1" />
        <div className="hero-ov2" />
        <div className="hero-watermark">ENERGIA SOLAR</div>

        <div className="hero-content">
          {/* LEFT */}
          <div className="hero-left">
            {/* <div className="hero-tag rv on">☀️ Feira de Ciências · 2025</div> */}
            <h1 className="hero-h1 rv on">
              Energia que vem do <em>Sol</em>
            </h1>
            <p className="hero-p rv on d2">
              O Sol irradia mais energia em 1 hora do que a humanidade inteira consome em um ano.
              Descubra como capturamos essa força e transformamos luz em eletricidade limpa.
            </p>
            <div className="hero-btns rv on d3">
              <button className="btn-primary" onClick={() => go("o-que-e")}>
                Explorar ↓
              </button>
              <button className="btn-ghost" onClick={() => go("como-funciona")}>
                Como funciona
              </button>
            </div>
          </div>

          {/* RIGHT – stat pills */}
          <div className="hero-right">
            <div className="hero-stat-row rv on d2">
              <div className="stat-pill">
                <div className="big">35%</div>
                <div className="lbl">Redução de<br />emissões</div>
              </div>
              <div className="stat-pill">
                <div className="big">95%</div>
                <div className="lbl">Economia na<br />conta de luz</div>
              </div>
            </div>
            <div className="hero-badges rv on d3">
              {["Fonte renovável", "Zero emissão CO₂", "Tecnologia madura", "Brasil: Top 5 solar"].map(b => (
                <div className="hero-badge-item" key={b}>
                  <span className="badge-dot" />{b}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="scroll-bar" />
          <span>Rolar</span>
        </div>
      </div>

      {/* ── BAND ── */}
      <div className="band">
        <span className="band-label">Presente em</span>
        <div className="band-items">
          {["Residências", "Comércios", "Indústrias", "Escolas", "Hospitais", "Usinas", "Satélites", "Calculadoras"].map(b => (
            <span className="band-item" key={b}>◆ {b}</span>
          ))}
        </div>
      </div>

      <div className="glow-div" />

      {/* ── O QUE É ── */}
      <div className="sec" id="o-que-e">
        <div className="ey rv">Fundamentos</div>
        <h2 className="sh rv d1">O que é Energia Solar?</h2>
        <div className="what-grid">
          <div>
            <p className="sd  rv d2">
              Energia solar é a energia obtida diretamente da radiação emitida pelo Sol. É a maior fonte
              de energia do sistema solar — limpa, renovável e praticamente inesgotável na escala humana.
            </p>
            <p className="sd rv d3" style={{ marginTop: 16 }}>
              Ela pode ser aproveitada de duas formas: <strong>fotovoltaica</strong> (converte luz em eletricidade)
              e <strong>térmica</strong> (aproveita o calor para aquecimento de água e ambientes).
              O Brasil possui uma das maiores irradiações solares do mundo — acima de 5 kWh/m² por dia
              em todo o território — tornando-se um dos maiores mercados solares do planeta.
            </p>
            <div className="chips rv d4">
              {[["Renovável", true], ["Limpa", false], ["Inesgotável", true], ["Silenciosa", false], ["Brasileira", true], ["Econômica", false]].map(([t, h]) => (
                <span key={t} className={`chip${h ? " hl" : ""}`}>{t}</span>
              ))}
            </div>
          </div>
          <div className="what-img-wrap rv fr d2">
            <img src={IMAGES.panels} alt="Painéis solares" loading="lazy" />
            <div className="what-img-overlay" />
            <div className="what-img-badge">
              <div className="wnum">5+</div>
              <div className="wtxt">kWh/m² por dia<br />no Brasil</div>
            </div>
          </div>
        </div>
      </div>

      <div className="glow-div" />

      {/* ── COMO FUNCIONA ── */}
      <div className="sec sec-alt" id="como-funciona">
        <div className="how-head">
          <div>
            <div className="ey rv">Processo</div>
            <h2 className="sh rv d1">Como Funciona?</h2>
          </div>
          <p className="sd rv d2" style={{ paddingTop: 28 }}>
            Da luz do Sol até a tomada da sua casa — o processo fotovoltaico é elegante, silencioso e
            completamente sem emissões.
          </p>
        </div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <div className={`step rv sc d${i + 1}`} key={i}>
              <div className="step-num">{i + 1}</div>
              <div className="step-ico">{s.ico}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glow-div" />

      {/* ── ESTRUTURA ── */}
      <div className="sec" id="estrutura">
        <div className="ey rv">Componentes</div>
        <h2 className="sh rv d1">Estrutura e Locais de Instalação</h2>
        <p className="sd subTi rv d2">
          Um sistema fotovoltaico completo vai dos painéis ao inversor. Pode ser instalado em
          telhados, terrenos ou em grandes usinas — cada escala tem sua aplicação ideal.
        </p>
        <div className="inst-grid">
          {INSTALL.map((c, i) => (
            <div key={i} className={`inst-card rv sc d${i + 1}`}>
              <div className="inst-img"><img src={c.img} alt={c.title} loading="lazy" /></div>
              <div className="inst-body">
                <div className="inst-tag">{c.tag}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glow-div" />

      {/* ── PROS CONS ── */}
      <div className="sec sec-dark" id="vantagens">
        <div className="ey rv">Análise</div>
        <h2 className="sh rv d1">Vantagens e Desvantagens</h2>
        <div className="pc-grid">
          <div className="pc-col pc-pro rv fl d2">
            <div className="pc-head">
              <div className="pc-ico">✅</div>
              <h3>Vantagens</h3>
            </div>
            <ul className="pc-list">
              {PROS.map((p, i) => (
                <li key={i}><span className="pc-dot" />{p}</li>
              ))}
            </ul>
          </div>
          <div className="pc-col pc-con rv fr d3">
            <div className="pc-head">
              <div className="pc-ico">⚠️</div>
              <h3>Desvantagens</h3>
            </div>
            <ul className="pc-list">
              {CONS.map((c, i) => (
                <li key={i}><span className="pc-dot" />{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="glow-div" />

      {/* ── CURIOSIDADES ── */}
      <div className="sec" id="curiosidades">
        <div className="ey rv">Você Sabia?</div>
        <h2 className="sh rv d1">Curiosidades Solares</h2>
        <p className="sd subTi rv d2">Números surpreendentes sobre a estrela que nos mantém vivos.</p>
        <div className="curio-grid">
          {CURIO.map((c, i) => (
            <div key={i} className={`curio-card rv d${(i % 3) + 1}`}>
              <div className="curio-num">{c.n}</div>
              <div className="curio-lbl">{c.l}</div>
              <p>{c.t}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glow-div" />

      {/* ── CONCLUSÃO ── */}
      <div className="concl" id="conclusao">
        <div className="concl-bg" />
        <div className="concl-ov" />
        <div className="concl-content">
          <div className="concl-left rv fl">
            <div className="ey">Futuro</div>
            <h2>A revolução solar já começou — e o Sol nunca vai apagar.</h2>
            <p>
              Vivemos a maior transição energética da história. Em menos de uma década, a energia solar
              passou de tecnologia de nicho a fonte mais barata de eletricidade já criada pelo ser humano.
            </p>
            <p>
              No Brasil, o setor emprega mais de 1 milhão de pessoas. Cada painel instalado é um passo
              concreto rumo a um planeta mais limpo, uma economia mais justa e um futuro energeticamente
              soberano.
            </p>
            <button className="btn-primary" style={{ marginTop: 28 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              ↑ Voltar ao início
            </button>
          </div>
          <div className="concl-stats rv fr d2">
            {[["#1", "Fonte de energia mais barata do mundo"], ["1M+", "Empregos no setor solar brasileiro"], ["90%", "Queda no custo desde 2010"], ["2030", "Meta: 25% da energia global"]].map(([n, l]) => (
              <div className="cs" key={l}>
                <div className="n">{n}</div>
                <div className="l">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* ── QUIZ ── */}
      <div className="quiz-wrap" id="quiz">
        <div className="quiz-inner">
          <div className="ey rv on">Quiz</div>
          <h2 className="sh rv on d1" style={{ marginBottom: 8 }}>Teste seu Conhecimento!</h2>
          <p className="sd subTi rv on d2" style={{ marginBottom: 48 }}>
            Você prestou atenção? Responda as 8 perguntas abaixo e descubra quanto aprendeu sobre energia solar.
          </p>
          <Quiz />
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer>
        <div className="f-logo">
          {/* <div className="f-sun"/> */}
          {/* Sol<span style={{color:"var(--sun)"}}>ar</span> */}
          <img className="logoImg" src={logo} alt="" />
        </div>
        <p>Feito por: <strong>João Mauricio</strong>, <strong>Vitor</strong>, <strong>Leonardo</strong>, <strong>Thaylor</strong></p>
        <p> 2026</p>
        {/* <p>Educação para um futuro sustentável 🌱</p> */}
      </footer>
    </>
  );
}