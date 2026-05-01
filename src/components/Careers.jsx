import { MONTSERRAT } from "../utils/constants";
import Reveal from "./Reveal";
import Icon from "./Icon";

const careers = [
  "Fashion Designer", "Apparel Designer", "Fashion Illustrator", "Textile Designer",
  "Fashion Stylist", "Merchandiser", "Fashion Consultant", "Costume Designer", "Fashion Entrepreneur",
];

const Careers = ({ isMobile }) => {
  return (
    <section
      id="careers"
      style={{
        background: "#000",
        padding: isMobile ? "64px 16px" : "100px 24px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <Reveal style={{ textAlign: "center", marginBottom: isMobile ? 36 : 56 }}>
          <span className="section-tag">Career Pathways</span>
          <h2
            style={{
              fontFamily: MONTSERRAT, textAlign: "center", color: "#fff",
              fontSize: isMobile ? "1.5rem" : "clamp(1.8rem,4vw,2.8rem)",
              fontWeight: 700,
            }}
          >
            Outcomes &amp; Career Opportunities
          </h2>
          <p
            style={{
              fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.5)",
              marginTop: 16, fontSize: isMobile ? "0.87rem" : "1rem",
              maxWidth: 560, marginLeft: "auto", marginRight: "auto", lineHeight: 1.7,
            }}
          >
            Graduates are ready for creative roles across retail, luxury, export, e-commerce,
            and entertainment sectors.
          </p>
        </Reveal>

        <div className="careers-flex">
          {careers.map((role, i) => (
            <Reveal key={i} delay={`delay-${Math.min((i % 4 + 1) * 100, 400)}`}>
              <div
                style={{
                  background: "transparent",
                  border: "1.5px solid rgba(194,9,10,0.5)",
                  borderRadius: 8,
                  padding: isMobile ? "11px 18px" : "14px 24px",
                  cursor: "default",
                  transition: "all 0.3s",
                  display: "flex", alignItems: "center", gap: 10,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "#c2090a";
                  e.currentTarget.style.borderColor = "#c2090a";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(194,9,10,0.5)";
                }}
              >
                <Icon name="star" size={11} color="#c2090a" />
                <span
                  style={{
                    fontFamily: MONTSERRAT, color: "#fff",
                    fontSize: isMobile ? "0.84rem" : "0.92rem",
                    fontWeight: 500,
                  }}
                >
                  {role}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Careers;