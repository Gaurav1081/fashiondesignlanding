import fsbg from "../assets/fashionbg.jpg";
import { MONTSERRAT } from "../utils/constants";
import Reveal from "./Reveal";

const CreativityBanner = ({ isMobile }) => {
  return (
    <section className="feature-banner">
      <img
        src={fsbg}
        alt="Fashion Studio"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", position: "absolute", inset: 0 }}
        loading="lazy"
      />
      <div
        style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(120deg, rgba(10,24,64,0.93) 0%, rgba(10,24,64,0.75) 55%, rgba(10,24,64,0.4) 100%)",
        }}
      />
      <div className="feature-banner-inner">
        <div style={{ maxWidth: isMobile ? "100%" : 640, width: "100%" }}>
          <Reveal type="slide-left">
            <p
              style={{
                fontFamily: MONTSERRAT, color: "#c2090a",
                fontSize: "0.75rem", fontWeight: 700,
                letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: 16,
              }}
            >
              The Program
            </p>
            <h2
              style={{
                fontFamily: MONTSERRAT,
                fontSize: isMobile ? "1.8rem" : "clamp(2rem,5vw,3.8rem)",
                fontWeight: 700, lineHeight: 1.15, marginBottom: 20,
                background: "linear-gradient(135deg, #13296e 0%, #fff 35%, #2563eb 60%, #13296e 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shimmer 5s linear infinite",
              }}
            >
              Where Creativity<br />Meets Craft
            </h2>
            <p
              style={{
                fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.72)",
                fontSize: isMobile ? "0.9rem" : "1rem",
                lineHeight: 1.78, maxWidth: 520, marginBottom: 28,
              }}
            >
              Our programs replicate real industry environments from sketch to spotlight.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["Sewing Labs", "Fabric Library", "Illustration Studio", "CAD Rooms", "Runway Space"].map(tag => (
                <span
                  key={tag}
                  style={{
                    fontFamily: MONTSERRAT,
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 20, padding: "6px 14px",
                    color: "rgba(255,255,255,0.85)",
                    fontSize: isMobile ? "0.72rem" : "0.8rem",
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default CreativityBanner;