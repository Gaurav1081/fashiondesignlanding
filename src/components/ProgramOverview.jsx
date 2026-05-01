import { MONTSERRAT, scrollToHeroForm } from "../utils/constants";
import Reveal from "./Reveal";
import GlowingEffect from "./GlowingEffect";
import Icon from "./Icon";

const snapshotItems = [
  { icon: "scissors",  text: "Fashion Show & Runway Exposure" },
  { icon: "award",     text: "Workshops by Industry Experts" },
  { icon: "star",      text: "Live Projects & Design Contests" },
  { icon: "layers",    text: "Portfolio & Lookbook Guidance" },
  { icon: "globe",     text: "Internships with Fashion Brands" },
  { icon: "briefcase", text: "Placement & Interview Training" },
];

const ProgramOverview = ({ isMobile, isTablet }) => {
  const isSmall = isMobile || isTablet;

  return (
    <section
      style={{
        background: "#f4f6fb",
        padding: isMobile ? "64px 16px" : isTablet ? "80px 20px" : "100px 24px",
      }}
    >
      <div
        style={{
          maxWidth: 1280, margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isSmall ? "1fr" : "repeat(auto-fit,minmax(340px,1fr))",
          gap: isSmall ? 40 : 64,
          alignItems: "center",
        }}
      >
        {/* Left: Details */}
        <Reveal type="slide-left">
          <span className="section-tag">Program Overview</span>
          <h2
            style={{
              fontFamily: MONTSERRAT, color: "#13296e",
              fontSize: isMobile ? "1.7rem" : "clamp(1.8rem,4vw,2.8rem)",
              fontWeight: 700, marginBottom: 28,
            }}
          >
            B. Des (Hons)<br />in Fashion Design
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              ["Degree",      "Bachelor of Design (B.Des (Hons)) in Fashion Design"],
              ["Duration",    "4 Years Full-Time"],
              ["Eligibility", "10+2 in any stream (Arts / Science / Commerce)"],
              ["Mode",        "On-Campus Studio Learning"],
            ].map(([k, v]) => (
              <div key={k} className="prog-detail-row">
                <div
                  style={{
                    fontFamily: MONTSERRAT, minWidth: 86,
                    background: "#13296e", color: "#fff",
                    borderRadius: 6, padding: "6px 10px",
                    fontSize: "0.68rem", fontWeight: 700,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    textAlign: "center", flexShrink: 0,
                  }}
                >
                  {k}
                </div>
                <p
                  style={{
                    fontFamily: MONTSERRAT, color: "#333",
                    fontSize: isMobile ? "0.88rem" : "0.95rem",
                    lineHeight: 1.5, paddingTop: 4,
                  }}
                >
                  {v}
                </p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              className="btn-primary"
              style={{ background: "#13296e", borderColor: "#13296e", padding: "12px 24px", borderRadius: 8, fontSize: "0.86rem", cursor: "pointer" }}
              onClick={scrollToHeroForm}
            >
              Apply Now →
            </button>
            <button
              className="btn-outline"
              style={{ color: "#13296e", borderColor: "#13296e", padding: "12px 24px", borderRadius: 8, fontSize: "0.86rem", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
            >
              <Icon name="download" size={15} color="#13296e" /> Brochure
            </button>
          </div>
        </Reveal>

        {/* Right: Snapshot card */}
        <Reveal delay="delay-200" type={isSmall ? "fade-up" : "slide-right"}>
          <div style={{ position: "relative", borderRadius: 20, overflow: "hidden" }}>
            <GlowingEffect
              spread={60} glow={true} disabled={false}
              proximity={100} inactiveZone={0.01} borderWidth={2}
              movementDuration={1.2}
              colors={["#c2090a", "#ff2020", "#9b0c0a"]}
            />
            <div
              style={{
                background: "#13296e", borderRadius: 20,
                padding: isMobile ? "28px 22px" : "40px 36px",
                position: "relative", overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute", bottom: -40, right: -40,
                  width: 200, height: 200, borderRadius: "50%",
                  background: "rgba(194,9,10,0.1)",
                }}
              />
              <h3
                style={{
                  fontFamily: MONTSERRAT, color: "#fff", fontSize: "1.05rem",
                  marginBottom: 24,
                  borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 14,
                }}
              >
                Quick Snapshot
              </h3>
              {snapshotItems.map(({ icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <div
                    style={{
                      width: 32, height: 32, borderRadius: 8,
                      background: "rgba(194,9,10,0.15)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon name={icon} size={15} color="#c2090a" />
                  </div>
                  <span style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.85)", fontSize: "0.88rem" }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ProgramOverview;