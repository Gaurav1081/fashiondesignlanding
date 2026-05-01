import ccaLogo from "../assets/CCA Logo.webp";
import sanskritiLogo from "../assets/SU Logo.jpg";

const Navbar = ({ scrolled }) => {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(10,24,80,0.98)" : "#0f2070",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.4)" : "none",
        borderBottom: "2px solid #9b0c0a",
        overflow: "hidden",
      }}
    >
      <div className="nav-inner">
        {/* Sanskriti Logo */}
        <a
          href="https://www.sanskriti.edu.in/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-flex", alignItems: "center", textDecoration: "none", flexShrink: 0 }}
        >
          <img
            src={sanskritiLogo}
            alt="Sanskriti University"
            className="nav-su-logo"
            style={{ height: 42, width: "auto", objectFit: "contain" }}
            onError={e => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextSibling.style.display = "flex";
            }}
          />
          <div style={{ display: "none", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 6, border: "1.5px solid rgba(255,255,255,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontSize: "0.9rem", fontWeight: 700 }}>S</span>
            </div>
            <span style={{ color: "#fff", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.1em" }}>SANSKRITI</span>
          </div>
        </a>

        {/* Right side */}
        <div className="nav-right">
          {/* CCA block */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="cca-label">In Association With</span>
            <div className="nav-divider" />
            <a
              href="https://cosmoscreativeacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}
            >
              <img
                src={ccaLogo}
                alt="CCA"
                className="cca-logo"
                onError={e => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "block";
                }}
              />
              <span style={{ display: "none", color: "#fff", fontSize: "0.9rem", fontWeight: 700 }}>CCA</span>
            </a>
          </div>

          <div className="nav-divider" />

          {/* Call button */}
          <a href="tel:+919358512345" className="nav-call-btn">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
            </svg>
            <span className="call-text">+91-9358-512345</span>
            <span className="call-short" style={{ display: "none" }}>Call Us</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;