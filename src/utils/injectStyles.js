export const injectStyles = () => {
  if (document.getElementById("brand-global")) return;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap";
  document.head.appendChild(link);

  const style = document.createElement("style");
  style.id = "brand-global";
  style.textContent = `
    *, *::before, *::after { box-sizing: border-box; }
    * { font-family: 'Montserrat', sans-serif; margin: 0; padding: 0; }
    body { overflow-x: hidden; }

    @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
    @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
    @keyframes scaleIn { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }
    @keyframes slideInLeft { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:translateX(0); } }
    @keyframes slideInRight { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
    @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
    @keyframes pulseGlow { 0%,100% { box-shadow: 0 0 15px rgba(194,9,10,0.3); } 50% { box-shadow: 0 0 30px rgba(194,9,10,0.6); } }
    @keyframes pulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.6; transform:scale(1.3); } }

    .anim-fade-up { animation: fadeUp 0.6s ease-out forwards; }
    .anim-slide-left { animation: slideInLeft 0.7s ease-out forwards; }
    .anim-slide-right { animation: slideInRight 0.7s ease-out forwards; }
    .anim-scale-in { animation: scaleIn 0.6s ease-out forwards; }
    .opacity-0-init { opacity: 0; }
    .delay-100 { animation-delay: 0.1s; }
    .delay-200 { animation-delay: 0.2s; }
    .delay-300 { animation-delay: 0.3s; }
    .delay-400 { animation-delay: 0.4s; }
    .delay-500 { animation-delay: 0.5s; }

    .pulse-dot { animation: pulse 2s ease-in-out infinite; }

    .shimmer-text {
      background: linear-gradient(90deg, #fff 0%, #c2090a 40%, #fff 60%, #c2090a 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shimmer 4s linear infinite;
    }

    .marquee-track { animation: marquee 30s linear infinite; }
    .marquee-track:hover { animation-play-state: paused; }

    .btn-primary {
      background: #c2090a; color: #fff;
      font-weight: 700; letter-spacing: 0.03em;
      border: 2px solid #c2090a; padding: 12px 28px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer; text-transform: uppercase; font-size: 0.85rem;
    }
    .btn-primary:hover {
      background: transparent; color: #c2090a;
      transform: translateY(-2px); box-shadow: 0 10px 20px rgba(194,9,10,0.3);
    }

    .btn-outline {
      background: transparent; color: #fff;
      font-weight: 700; border: 2px solid #fff;
      padding: 12px 28px; transition: all 0.3s ease;
      cursor: pointer; text-transform: uppercase; font-size: 0.85rem;
    }
    .btn-outline:hover { background: #fff; color: #13296e; transform: translateY(-2px); }

    .nav-link {
      font-weight: 600; color: rgba(255,255,255,0.9);
      text-decoration: none; font-size: 0.8rem;
      letter-spacing: 0.05em; transition: color 0.3s;
      text-transform: uppercase;
    }
    .nav-link:hover { color: #c2090a; }

    .card-hover { transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease; }
    .card-hover:hover { transform: translateY(-10px); box-shadow: 0 25px 50px rgba(194,9,10,0.2); }

    .section-tag {
      font-size: 0.7rem; font-weight: 800;
      letter-spacing: 0.25em; text-transform: uppercase;
      color: #c2090a; margin-bottom: 12px; display: block;
    }

    .testimonial-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 20px; padding: 35px;
      transition: border-color 0.3s ease;
    }
    .testimonial-card:hover { border-color: #c2090a; }

    .glow-card-wrap { position: relative; border-radius: 16px; }

    .hf-input, .hf-select {
      font-family: 'Montserrat', sans-serif;
      background: #f8f9fd;
      border: 1.5px solid #dde1ec;
      color: #1a1a2e;
      padding: 10px 14px 10px 38px;
      border-radius: 8px;
      font-size: 0.85rem;
      outline: none;
      width: 100%;
      transition: border-color 0.3s, box-shadow 0.3s;
      box-sizing: border-box;
    }
    .hf-select { -webkit-appearance: none; cursor: pointer; }
    .hf-input:focus, .hf-select:focus {
      border-color: #c2090a;
      box-shadow: 0 0 0 3px rgba(194,9,10,0.1);
    }

    .nav-inner {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 24px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .nav-right { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
    .nav-divider { width: 1px; height: 38px; background: rgba(255,255,255,0.2); flex-shrink: 0; }
    .nav-call-btn {
      background: #c2090a; color: #fff; border: none;
      border-radius: 30px; padding: 9px 18px;
      font-family: 'Montserrat', sans-serif; font-weight: 600; font-size: 0.78rem;
      cursor: pointer; text-decoration: none; letter-spacing: 0.04em;
      display: flex; align-items: center; gap: 6px;
      box-shadow: 0 4px 16px rgba(194,9,10,0.4);
      transition: transform 0.2s, box-shadow 0.2s;
      white-space: nowrap; flex-shrink: 0;
    }
    .nav-call-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(194,9,10,0.55); }

    .cca-label { font-size: 0.55rem; color: rgba(255,255,255,0.45); letter-spacing: 0.18em; text-transform: uppercase; line-height: 1.2; white-space: nowrap; }
    .cca-logo { height: 100px; width: auto; object-fit: contain; }

    @media (max-width: 768px) {
      .nav-inner { height: 56px; padding: 0 12px; gap: 8px; }
      .nav-right { gap: 6px; }
      .nav-divider { display: none; }
      .cca-label { display: none; }
      .cca-logo { height: 70px; }
      .nav-call-btn { font-size: 0.7rem; padding: 7px 12px; gap: 4px; }
      .nav-su-logo { height: 36px !important; }
      .marquee-track { animation-duration: 20s; }
    }

    @media (max-width: 480px) {
      .nav-inner { height: 52px; padding: 0 10px; }
      .cca-logo { height: 56px; }
      .nav-su-logo { height: 30px !important; }
      .nav-call-btn { font-size: 0.65rem; padding: 6px 10px; }
      .call-text { display: none; }
      .call-short { display: inline !important; }
    }

    .hero-stats { display: flex; gap: 28px; margin-top: 44px; flex-wrap: wrap; }
    @media (max-width: 768px) { .hero-stats { gap: 16px; margin-top: 28px; } }
    @media (max-width: 480px) {
      .hero-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 20px; }
    }

    .hero-cta-row { display: flex; gap: 12px; flex-wrap: wrap; }
    @media (max-width: 380px) {
      .hero-cta-row { flex-direction: column; }
      .hero-cta-row button { width: 100%; justify-content: center; }
    }

    .prog-detail-row { display: flex; gap: 16px; align-items: flex-start; }
    @media (max-width: 400px) {
      .prog-detail-row { flex-direction: column; gap: 6px; }
    }

    .curriculum-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    @media (max-width: 580px) {
      .curriculum-grid { grid-template-columns: 1fr; }
    }

    .careers-flex { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-bottom: 60px; }

    .footer-top-row {
      display: flex; align-items: center; gap: 0;
      padding-bottom: 36px; margin-bottom: 36px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      flex-wrap: wrap; justify-content: space-between;
    }
    @media (max-width: 900px) {
      .footer-top-row { flex-direction: column; align-items: center; gap: 24px; text-align: center; }
      .footer-top-row > p { margin-left: 0 !important; margin-right: 0 !important; max-width: 100% !important; }
    }

    .why-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 28px; }

    .asso-row {
      display: flex; flex-direction: row;
      align-items: center; justify-content: center; gap: 0;
    }
    @media (max-width: 900px) {
      .asso-row { flex-direction: column; gap: 20px; }
    }

    .gallery-img-wrap { width: 260px; height: 170px; flex-shrink: 0; }
    @media (max-width: 480px) {
      .gallery-img-wrap { width: 200px; height: 140px; }
    }

    .feature-banner { position: relative; overflow: hidden; height: 460px; }
    @media (max-width: 768px) { .feature-banner { height: auto; min-height: 360px; } }
    @media (max-width: 480px) { .feature-banner { min-height: 300px; } }

    .feature-banner-inner {
      position: absolute; inset: 0;
      display: flex; align-items: center;
      padding: 0 8%;
    }
    @media (max-width: 768px) { .feature-banner-inner { padding: 40px 20px; position: relative; } }

    @media (min-width: 768px) { #sticky-mobile-cta { display: none !important; } }
    @media (max-width: 768px) { #scroll-top-btn { bottom: 72px !important; right: 14px !important; } }
  `;
  document.head.appendChild(style);
};