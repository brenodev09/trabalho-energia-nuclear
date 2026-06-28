import { useEffect, useRef, useState } from "react";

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
    height:64px; padding:0 56px;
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
  { img: IMAGES.panels,  tag: "Componente", title: "Painéis Fotovoltaicos",  desc: "Células de silício com 15–22% de eficiência e vida útil de 25+ anos." },
  { img: IMAGES.inverter,tag: "Equipamento", title: "Inversores Solares",     desc: "Convertem CC em CA. Modelos string, microinversores ou híbridos." },
  { img: IMAGES.rooftop, tag: "Residencial", title: "Telhados e Comércios",   desc: "Orientação norte-sul e inclinação 20–35° maximizam a captação no Brasil." },
  { img: IMAGES.farm,    tag: "Industrial",  title: "Usinas Fotovoltaicas",   desc: "Parques solares em escala GW abastecem cidades inteiras." },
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
  { n:"173.000 TW", l:"Potencial Solar", t:"A Terra recebe 173 mil terawatts do Sol — 10.000 vezes mais do que toda a humanidade consome atualmente." },
  { n:"1,5h",      l:"Para o Mundo",    t:"Em apenas 90 minutos, a energia solar que chega à Terra supriria o consumo mundial por um ano inteiro." },
  { n:"30%/ano",   l:"Crescimento",     t:"A capacidade solar global cresce ~30% ao ano, sendo a fonte de energia que mais se expande no planeta." },
  { n:">25 anos",  l:"Vida Útil",       t:"Painéis modernos mantêm 80% da eficiência após 25 anos e podem operar por até 40 anos com boa manutenção." },
  { n:"7%",        l:"Energia Global",  t:"Em 2024, solar já responde por 7% da geração elétrica mundial, com meta de 25% até 2030 pela IEA." },
  { n:"0 CO₂",     l:"Na Operação",     t:"Cada kW instalado evita ~0,5 tonelada de CO₂/ano — equivalente a plantar 25 árvores anualmente." },
];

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
          <div className="logo-sun" />
          Solar
          <img src="" alt="" />
        </div>
        <ul className="nav-links">
          {[["O que é","o-que-e"],["Como Funciona","como-funciona"],["Estrutura","estrutura"],["Vantagens","vantagens"],["Curiosidades","curiosidades"]].map(([l,id]) => (
            <li key={id}><a href={`#${id}`} onClick={(e)=>{e.preventDefault();go(id)}}>{l}</a></li>
          ))}
        </ul>
        <button className="nav-cta" onClick={()=>go("o-que-e")}>Explorar ↓</button>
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
              <button className="btn-primary" onClick={()=>go("o-que-e")}>
                Explorar ↓
              </button>
              <button className="btn-ghost" onClick={()=>go("como-funciona")}>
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
              {["Fonte renovável","Zero emissão CO₂","Tecnologia madura","Brasil: Top 5 solar"].map(b=>(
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
          {["Residências","Comércios","Indústrias","Escolas","Hospitais","Usinas","Satélites","Calculadoras"].map(b=>(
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
            <p className="sd rv d2">
              Energia solar é a energia obtida diretamente da radiação emitida pelo Sol. É a maior fonte
              de energia do sistema solar — limpa, renovável e praticamente inesgotável na escala humana.
            </p>
            <p className="sd rv d3" style={{marginTop:16}}>
              Ela pode ser aproveitada de duas formas: <strong>fotovoltaica</strong> (converte luz em eletricidade)
              e <strong>térmica</strong> (aproveita o calor para aquecimento de água e ambientes).
              O Brasil possui uma das maiores irradiações solares do mundo — acima de 5 kWh/m² por dia
              em todo o território — tornando-se um dos maiores mercados solares do planeta.
            </p>
            <div className="chips rv d4">
              {[["Renovável",true],["Limpa",false],["Inesgotável",true],["Silenciosa",false],["Brasileira",true],["Econômica",false]].map(([t,h])=>(
                <span key={t} className={`chip${h?" hl":""}`}>{t}</span>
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
          <p className="sd rv d2" style={{paddingTop:28}}>
            Da luz do Sol até a tomada da sua casa — o processo fotovoltaico é elegante, silencioso e
            completamente sem emissões.
          </p>
        </div>
        <div className="steps">
          {STEPS.map((s,i)=>(
            <div className={`step rv sc d${i+1}`} key={i}>
              <div className="step-num">{i+1}</div>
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
        <p className="sd rv d2">
          Um sistema fotovoltaico completo vai dos painéis ao inversor. Pode ser instalado em
          telhados, terrenos ou em grandes usinas — cada escala tem sua aplicação ideal.
        </p>
        <div className="inst-grid">
          {INSTALL.map((c,i)=>(
            <div key={i} className={`inst-card rv sc d${i+1}`}>
              <div className="inst-img"><img src={c.img} alt={c.title} loading="lazy"/></div>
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
              {PROS.map((p,i)=>(
                <li key={i}><span className="pc-dot"/>{p}</li>
              ))}
            </ul>
          </div>
          <div className="pc-col pc-con rv fr d3">
            <div className="pc-head">
              <div className="pc-ico">⚠️</div>
              <h3>Desvantagens</h3>
            </div>
            <ul className="pc-list">
              {CONS.map((c,i)=>(
                <li key={i}><span className="pc-dot"/>{c}</li>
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
        <p className="sd rv d2">Números surpreendentes sobre a estrela que nos mantém vivos.</p>
        <div className="curio-grid">
          {CURIO.map((c,i)=>(
            <div key={i} className={`curio-card rv d${(i%3)+1}`}>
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
            <button className="btn-primary" style={{marginTop:28}} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
              ↑ Voltar ao início
            </button>
          </div>
          <div className="concl-stats rv fr d2">
            {[["#1","Fonte de energia mais barata do mundo"],["1M+","Empregos no setor solar brasileiro"],["90%","Queda no custo desde 2010"],["2030","Meta: 25% da energia global"]].map(([n,l])=>(
              <div className="cs" key={l}>
                <div className="n">{n}</div>
                <div className="l">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer>
        <div className="f-logo">
          <div className="f-sun"/>
          Sol<span style={{color:"var(--sun)"}}>ar</span>
        </div>
        <p>Projeto Feira de Ciências · 2025</p>
        <p>Educação para um futuro sustentável 🌱</p>
      </footer>
    </>
  );
}