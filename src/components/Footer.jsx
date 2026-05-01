import ccaLogo      from "../assets/CCA Logo.webp";
import sanskritiLogo from "../assets/SU Logo.jpg";
import { MONTSERRAT, scrollToHeroForm } from "../utils/constants";

const Footer = ({ isMobile }) => {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #0d1e60 0%, #081440 100%)",
        borderTop: "2px solid #9b0c0a",
        padding: isMobile ? "40px 16px 24px" : "56px 24px 32px",
        position: "relative", overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 2 }}>

        {/* Top row */}
        <div className="footer-top-row">
          <a
            href="https://www.sanskriti.edu.in/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}
          >
            <img
              src={sanskritiLogo}
              alt="Sanskriti University"
              style={{ height: 48, width: "auto", objectFit: "contain" }}
              onError={e => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextSibling.style.display = "flex";
              }}
            />
            <div style={{ display: "none", alignItems: "center", gap: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 6, border: "1.5px solid rgba(255,255,255,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontSize: "1rem", fontWeight: 700 }}>S</span>
              </div>
              <span style={{ color: "#fff", fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.1em" }}>SANSKRITI</span>
            </div>
          </a>

          <p
            style={{
              fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.4)",
              fontSize: "0.76rem", lineHeight: 1.6, maxWidth: 340,
            }}
          >
            Shaping the next generation of fashion designers through industry-aligned education
            and creative training.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ textAlign: "right" }}>
              <span style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.45)", fontSize: "0.52rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
                In Association With
              </span>
            </div>
            <div style={{ width: 1, height: 44, background: "rgba(255,255,255,0.15)" }} />
            <a
              href="https://cosmoscreativeacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}
            >
              <img
                src={ccaLogo}
                alt="CCA"
                style={{ height: 120, width: 100, objectFit: "contain" }}
                onError={e => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "block";
                }}
              />
              <span style={{ display: "none", color: "#fff", fontSize: "1rem", fontWeight: 700 }}>CCA</span>
            </a>
          </div>
        </div>

        {/* Links grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(auto-fit,minmax(160px,1fr))",
            gap: isMobile ? 28 : 40,
            marginBottom: 36,
          }}
        >
          <div>
            <h4 style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "0.88rem", marginBottom: 14, letterSpacing: "0.1em" }}>
              Programme
            </h4>
            {["Overview", "Curriculum"].map(l => (
              <div key={l} style={{ marginBottom: 8 }}>
                <a
                  href="#"
                  style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.45)", fontSize: "0.82rem", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#c2090a"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.45)"}
                >
                  {l}
                </a>
              </div>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "0.88rem", marginBottom: 14, letterSpacing: "0.1em" }}>
              Admissions
            </h4>
            {["Apply Now", "Download Brochure"].map(l => (
              <div key={l} style={{ marginBottom: 8 }}>
                <a
                  href="#"
                  style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.45)", fontSize: "0.82rem", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#c2090a"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.45)"}
                >
                  {l}
                </a>
              </div>
            ))}
          </div>

          <div style={{ gridColumn: isMobile ? "1 / -1" : "auto" }}>
            <h4 style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "0.88rem", marginBottom: 14, letterSpacing: "0.1em" }}>
              Connect
            </h4>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c2090a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
              </svg>
              <a
                href="tel:+919358512345"
                style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.65)", fontSize: "0.82rem", textDecoration: "none" }}
              >
                +91-9358-512345
              </a>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c2090a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7l-10 7L2 7" />
              </svg>
              <span style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.65)", fontSize: "0.82rem" }}>
                admissions@sanskriti.edu.in
              </span>
            </div>
            <button
              className="btn-primary"
              style={{ padding: "10px 20px", borderRadius: 30, fontSize: "0.8rem", cursor: "pointer" }}
              onClick={scrollToHeroForm}
            >
              Apply Now →
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            paddingTop: 18,
            display: "flex", justifyContent: "space-between",
            flexWrap: "wrap", gap: 8,
          }}
        >
          <p style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.25)", fontSize: "0.72rem" }}>
            © 2026 Sanskriti University × CCA · B.Des in Fashion Design. All rights reserved.
          </p>
          <p style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.25)", fontSize: "0.72rem" }}>
            Privacy Policy · Terms · Sitemap
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;