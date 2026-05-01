import heroBanner from "../assets/heroo.png";
import { MONTSERRAT, scrollToHeroForm } from "../utils/constants";
import Icon from "./Icon";
import HeroEnquiryForm from "./HeroEnquiryForm";

const Hero = ({ isMobile, isTablet }) => {
  const isSmall = isMobile || isTablet;

  const heroGridCols   = isSmall ? "1fr" : "1fr 400px";
  const heroPadding    = isMobile ? "64px 16px 90px" : isTablet ? "72px 20px 90px" : "80px 32px 120px";
  const heroGap        = isMobile ? 32 : isTablet ? 36 : 56;
  const heroTitleSize  = isMobile ? "2rem" : isTablet ? "2.6rem" : "clamp(2.2rem,4.5vw,3.8rem)";
  const heroDescSize   = isMobile ? "0.85rem" : "1rem";
  const heroBgPos      = isMobile ? "68% center" : isTablet ? "65% center" : "center";

  return (
    <section
      id="overview"
      style={{
        paddingTop: 0,
        minHeight: isSmall ? "auto" : "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        clipPath: isMobile
          ? "polygon(0 0,100% 0,100% 98%,0 100%)"
          : isTablet
          ? "polygon(0 0,100% 0,100% 97%,0 100%)"
          : "polygon(0 0,100% 0,100% 93%,0 100%)",
        overflow: "hidden",
        backgroundImage: `url(${heroBanner})`,
        backgroundSize: "cover",
        backgroundPosition: heroBgPos,
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "scroll",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: isMobile
            ? "linear-gradient(160deg, rgba(13,30,82,0.95) 0%, rgba(10,20,60,0.90) 50%, rgba(26,4,4,0.88) 100%)"
            : isTablet
            ? "linear-gradient(145deg, rgba(13,30,82,0.92) 0%, rgba(10,20,60,0.82) 50%, rgba(26,4,4,0.78) 100%)"
            : "linear-gradient(135deg, rgba(13,30,82,0.85) 0%, rgba(10,20,60,0.75) 40%, rgba(26,4,4,0.70) 80%, rgba(42,8,8,0.65) 100%)",
          zIndex: 1,
        }}
      />

      <div
        style={{
          maxWidth: 1280, margin: "0 auto",
          padding: heroPadding, width: "100%",
          position: "relative", zIndex: 2,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: heroGridCols,
            gap: heroGap,
            alignItems: "center",
          }}
        >
          {/* LEFT: Text */}
          <div>
            {/* Badge */}
            <div
              style={{
                fontFamily: MONTSERRAT,
                background: "rgba(255,255,255,0.1)",
                color: "#fff",
                padding: isMobile ? "5px 12px" : "6px 16px",
                borderRadius: 100,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: isMobile ? "0.62rem" : "0.75rem",
                marginBottom: isMobile ? 14 : 24,
                border: "1px solid rgba(255,255,255,0.2)",
                flexWrap: "wrap",
              }}
            >
              <span
                className="pulse-dot"
                style={{ width: 6, height: 6, background: "#c2090a", borderRadius: "50%", display: "inline-block", flexShrink: 0 }}
              />
              {isMobile ? "B.Des · Admissions Open 2026" : "B.Des Degree in Fashion Design · Admissions Open 2026"}
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: MONTSERRAT, color: "#fff",
                fontSize: heroTitleSize, fontWeight: 700,
                lineHeight: 1.15, marginBottom: 14,
              }}
            >
              Design the Future<br /><span className="shimmer-text">of Fashion</span>
            </h1>

            <p
              style={{
                fontFamily: MONTSERRAT,
                color: "rgba(255,255,255,0.5)",
                fontSize: "0.72rem", fontWeight: 600,
                letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 6,
              }}
            >
              Mentoring Future Designers
            </p>
            <p
              style={{
                fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.75)",
                fontSize: heroDescSize, lineHeight: 1.78,
                marginBottom: isMobile ? 22 : 34,
              }}
            >
              Turn creativity into couture with industry-driven training, hands-on garment
              construction, fashion illustration, and portfolio development.
            </p>

            {/* CTA Buttons */}
            <div className="hero-cta-row">
              <button
                onClick={scrollToHeroForm}
                style={{
                  fontFamily: MONTSERRAT, background: "#c2090a", color: "#fff",
                  border: "2px solid #c2090a",
                  padding: isMobile ? "11px 20px" : "13px 28px",
                  borderRadius: 8,
                  fontSize: isMobile ? "0.8rem" : "0.9rem",
                  fontWeight: 700, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 8,
                  transition: "all 0.3s", textTransform: "uppercase", letterSpacing: "0.03em",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#c2090a";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "#c2090a";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Icon name="arrowright" size={15} color="inherit" /> Apply Now
              </button>
              <button
                style={{
                  fontFamily: MONTSERRAT, background: "transparent",
                  border: "2px solid rgba(255,255,255,0.7)", color: "#fff",
                  padding: isMobile ? "11px 20px" : "13px 28px",
                  borderRadius: 8,
                  fontSize: isMobile ? "0.8rem" : "0.9rem",
                  fontWeight: 700, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 8,
                  transition: "all 0.3s", textTransform: "uppercase", letterSpacing: "0.03em",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "#fff";
                  e.currentTarget.style.color = "#13296e";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Icon name="download" size={15} color="inherit" /> Brochure
              </button>
            </div>

            {/* Stats */}
            <div className="hero-stats">
              {[
                ["4 Years",     "Full-Time Program"],
                ["10+2",        "Any Stream Eligible"],
                ["On-Campus",   "Studio Learning"],
                ["B.Des (Hons)","Degree Awarded"],
              ].map(([val, label]) => (
                <div key={val} style={{ borderLeft: "3px solid #c2090a", paddingLeft: 12 }}>
                  <div style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: isMobile ? "0.9rem" : "1.1rem", fontWeight: 700 }}>{val}</div>
                  <div style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.45)", fontSize: isMobile ? "0.58rem" : "0.68rem", letterSpacing: "0.05em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Form Card */}
          <div
            id="hero-enquiry-form"
            style={{
              background: "#fff", borderRadius: 16,
              boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
              border: "1px solid rgba(255,255,255,0.08)",
              overflow: "hidden",
              ...(isTablet ? { maxWidth: 480, margin: "0 auto", width: "100%" } : {}),
            }}
          >
            <div style={{ background: "#13296e", padding: isMobile ? "14px 18px" : "20px 26px" }}>
              <p
                style={{
                  fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.6)",
                  fontSize: "0.65rem", letterSpacing: "0.18em",
                  textTransform: "uppercase", marginBottom: 4, textAlign: "center",
                }}
              >
                Admissions Open 2026
              </p>
              <h3
                style={{
                  fontFamily: MONTSERRAT, color: "#fff",
                  fontSize: isMobile ? "1rem" : "1.25rem",
                  fontWeight: 700, textAlign: "center",
                }}
              >
                Enquiry Form
              </h3>
              <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 8 }}>
                <div style={{ width: 28, height: 3, background: "#c2090a", borderRadius: 2 }} />
                <div style={{ width: 12, height: 3, background: "rgba(255,255,255,0.2)", borderRadius: 2 }} />
                <div style={{ width: 12, height: 3, background: "rgba(255,255,255,0.2)", borderRadius: 2 }} />
              </div>
            </div>
            <div style={{ padding: isMobile ? "14px 14px 18px" : "22px 26px 24px" }}>
              <HeroEnquiryForm />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      {!isMobile && (
        <div
          style={{
            position: "absolute", bottom: 24, left: "50%",
            transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: 6, zIndex: 2,
          }}
        >
          <span
            style={{
              fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.3)",
              fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
          <div style={{ width: 1, height: 28, background: "linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)" }} />
        </div>
      )}
    </section>
  );
};

export default Hero;