import fsbg2 from "../assets/fashionbg2.jpg";
import { MONTSERRAT, scrollToHeroForm } from "../utils/constants";
import Reveal from "./Reveal";

const StudioBanner = ({ isMobile }) => {
  return (
    <section className="feature-banner" style={{ height: isMobile ? "auto" : 500 }}>
      <img
        src={fsbg2}
        alt="Fashion Design Studio"
        style={{
          width: "100%",
          height: isMobile ? 260 : "100%",
          objectFit: "cover",
          display: "block",
          ...(isMobile ? {} : { position: "absolute", inset: 0 }),
        }}
        loading="lazy"
      />

      {isMobile ? (
        <div style={{ background: "#13296e", padding: "32px 20px" }}>
          <Reveal type="fade-up">
            <span className="section-tag">Studio Life</span>
            <h2
              style={{
                fontFamily: MONTSERRAT, color: "#fff",
                fontSize: "1.6rem", fontWeight: 700, lineHeight: 1.2, marginBottom: 16,
              }}
            >
              Learn in Industry-Grade Studios
            </h2>
            <p
              style={{
                fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.75)",
                fontSize: "0.9rem", lineHeight: 1.7, marginBottom: 24,
              }}
            >
              State-of-the-art sewing labs, fabric libraries, illustration studios, and CAD rooms
              built to match what you'll encounter in the industry.
            </p>
            <button
              className="btn-primary"
              style={{ padding: "13px 28px", borderRadius: 8, fontSize: "0.9rem", cursor: "pointer" }}
              onClick={scrollToHeroForm}
            >
              Apply Now →
            </button>
          </Reveal>
        </div>
      ) : (
        <>
          <div
            style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(135deg, rgba(19,41,110,0.85) 0%, rgba(0,0,0,0.4) 50%, rgba(194,9,10,0.3) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", alignItems: "center",
              justifyContent: "flex-start",
              padding: "0 10%",
            }}
          >
            <Reveal type="slide-left">
              <span className="section-tag">Studio Life</span>
              <h2
                style={{
                  fontFamily: MONTSERRAT, color: "#fff",
                  fontSize: "clamp(2rem,5vw,3.5rem)",
                  fontWeight: 700, lineHeight: 1.2, marginBottom: 18,
                }}
              >
                Learn in Industry-<br />Grade Studios
              </h2>
              <p
                style={{
                  fontFamily: MONTSERRAT, color: "rgba(255,255,255,0.75)",
                  maxWidth: 480, fontSize: "1rem", lineHeight: 1.7, marginBottom: 28,
                }}
              >
                State-of-the-art sewing labs, fabric libraries, illustration studios, and CAD rooms
                built to match the industry.
              </p>
              <button
                className="btn-primary"
                style={{ padding: "14px 32px", borderRadius: 8, fontSize: "0.95rem", cursor: "pointer" }}
                onClick={scrollToHeroForm}
              >
                Apply Now →
              </button>
            </Reveal>
          </div>
        </>
      )}
    </section>
  );
};

export default StudioBanner;