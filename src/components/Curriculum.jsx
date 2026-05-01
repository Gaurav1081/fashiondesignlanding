import { MONTSERRAT } from "../utils/constants";
import Reveal from "./Reveal";

const curriculumItems = [
  "Design & Creative Foundations",
  "Pattern Making & Garment Construction",
  "Textiles & Fabric Knowledge",
  "Apparel Manufacturing & Production",
  "Fashion Studies & Industry Knowledge",
  "Digital & CAD Skills",
  "Fashion Business & Entrepreneurship",
  "Fashion Sustainability & Social Responsibility",
];

const Curriculum = ({ isMobile, isTablet }) => {
  return (
    <section
      id="curriculum"
      style={{
        background: "#13296e",
        padding: isMobile ? "64px 16px" : isTablet ? "80px 20px" : "100px 24px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <Reveal style={{ marginBottom: isMobile ? 36 : 56 }}>
          <div
            style={{
              display: "flex",
              alignItems: isMobile ? "flex-start" : "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap", gap: 16,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              paddingBottom: 32,
            }}
          >
            <div>
              <span className="section-tag">Academic Curriculum</span>
              <h2
                style={{
                  fontFamily: MONTSERRAT, color: "#fff",
                  fontSize: isMobile ? "1.7rem" : "clamp(2rem,4vw,3rem)",
                  fontWeight: 700, lineHeight: 1.15, marginTop: 8,
                }}
              >
                What You Will Learn
              </h2>
            </div>
            <p
              style={{
                fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.5)",
                fontSize: isMobile ? "0.85rem" : "0.95rem",
                maxWidth: 360, lineHeight: 1.75,
              }}
            >
              Comprehensive training across every dimension of professional fashion design.
            </p>
          </div>
        </Reveal>

        <div className="curriculum-grid">
          {curriculumItems.map((item, i) => (
            <Reveal key={i} delay={`delay-${Math.min((i % 2 + 1) * 100, 300)}`}>
              <div
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 10,
                  padding: isMobile ? "14px 16px" : "18px 22px",
                  display: "flex", alignItems: "center", gap: 14,
                  transition: "background 0.25s ease, border-color 0.25s ease, transform 0.25s ease",
                  cursor: "default",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "rgba(194,9,10,0.1)";
                  e.currentTarget.style.borderColor = "rgba(194,9,10,0.35)";
                  e.currentTarget.style.transform = "translateX(6px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div
                  style={{
                    minWidth: 36, height: 36, borderRadius: "50%",
                    background: "linear-gradient(135deg, #9b0c0a, #c2090a)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "0.65rem", fontWeight: 700 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.85)",
                    fontSize: isMobile ? "0.84rem" : "0.92rem", lineHeight: 1.45,
                  }}
                >
                  {item}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Curriculum;