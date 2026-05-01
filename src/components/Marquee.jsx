import { MONTSERRAT } from "../utils/constants";

const marqueeItems = [
  "FASHION DESIGN", "GARMENT CONSTRUCTION", "TEXTILE STUDIES", "FASHION ILLUSTRATION",
  "PORTFOLIO DEVELOPMENT", "COLLECTION DESIGN", "FASHION MARKETING", "CAD DESIGN", "DRAPING TECHNIQUES",
  "FASHION STYLING", "FASHION DESIGN", "GARMENT CONSTRUCTION", "TEXTILE STUDIES", "FASHION ILLUSTRATION",
  "PORTFOLIO DEVELOPMENT", "COLLECTION DESIGN", "FASHION MARKETING", "CAD DESIGN",
];

const Marquee = () => {
  return (
    <div style={{ background: "#c2090a", padding: "12px 0", overflow: "hidden" }}>
      <div className="marquee-track" style={{ display: "flex", width: "max-content" }}>
        {marqueeItems.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: MONTSERRAT, color: "#fff",
              fontSize: "0.68rem", fontWeight: 600,
              letterSpacing: "0.18em", whiteSpace: "nowrap",
              padding: "0 24px", borderRight: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;