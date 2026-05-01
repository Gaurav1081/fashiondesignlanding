import { MONTSERRAT } from "../utils/constants";
import Reveal from "./Reveal";
import GlowingEffect from "./GlowingEffect";

const whyChoose = [
  {
    icon: "cpu",
    title: "Industry-Ready Curriculum",
    sub: "Concept to Consumer",
    desc: "Our curriculum is strategically designed to guide you from foundational design principles to advanced garment production, branding, retail strategy, and consumer-focused market understanding, ensuring holistic industry readiness.",
  },
  {
    icon: "award",
    title: "Skill-Focused Outcomes",
    sub: "Career-First Approach",
    desc: "Our studio-led learning gives you real industry workflows, enabling you to build a strong, placement-ready portfolio while gaining hands-on experience that prepares you to step confidently into leading fashion studios and brands.",
  },
];

const WhyChoose = ({ isMobile, isTablet }) => {
  return (
    <section
      style={{
        background: "#fff",
        padding: isMobile ? "64px 16px" : isTablet ? "80px 20px" : "100px 24px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <Reveal style={{ textAlign: "center", marginBottom: isMobile ? 40 : 64 }}>
          <span className="section-tag">Why Choose Us</span>
          <h2
            style={{
              fontFamily: MONTSERRAT, color: "#13296e",
              fontSize: isMobile ? "1.6rem" : "clamp(1.8rem,4vw,2.8rem)",
              fontWeight: 700,
            }}
          >
            Our B.Des (Hons) Fashion<br />Design Program
          </h2>
        </Reveal>

        <div className="why-grid">
          {whyChoose.map((item, i) => (
            <Reveal key={i} delay={`delay-${(i + 1) * 100}`}>
              <div style={{ position: "relative", borderRadius: 16, height: "100%", overflow: "hidden" }}>
                <GlowingEffect
                  spread={50} glow={true} disabled={false}
                  proximity={80} inactiveZone={0.01} borderWidth={2}
                  movementDuration={1.5}
                  colors={["#c2090a", "#ff4040", "#9b0c0a"]}
                />
                <div
                  className="card-hover"
                  style={{
                    background: "#13296e", borderRadius: 16,
                    padding: isMobile ? "28px 22px" : "40px 32px",
                    height: "100%", position: "relative", overflow: "hidden",
                    border: "1px solid rgba(194,9,10,0.2)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute", top: 0, right: 0,
                      width: 80, height: 80,
                      background: "rgba(194,9,10,0.08)",
                      borderRadius: "0 16px 0 80px",
                    }}
                  />
                  <h3 style={{ fontFamily: MONTSERRAT, color: "#fff", fontSize: "1.1rem", fontWeight: 700, marginBottom: 6 }}>
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: MONTSERRAT, color: "#c2090a",
                      fontSize: "0.72rem", fontWeight: 600,
                      letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14,
                    }}
                  >
                    {item.sub}
                  </p>
                  <p style={{ fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;