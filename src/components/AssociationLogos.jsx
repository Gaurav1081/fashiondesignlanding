import { MONTSERRAT } from "../utils/constants";
import Reveal from "./Reveal";

import aiu  from "../assets/asso/aiu.jpg";
import icar from "../assets/asso/icar.jpg";
import naac from "../assets/asso/naac.jpg";
import ncte from "../assets/asso/ncte.jpg";
import pci  from "../assets/asso/pci.jpg";
import ugc  from "../assets/asso/ugc.jpg";

const assoLogos = [
  { src: aiu,  alt: "AIU"  },
  { src: icar, alt: "ICAR" },
  { src: naac, alt: "NAAC" },
  { src: ncte, alt: "NCTE" },
  { src: pci,  alt: "PCI"  },
  { src: ugc,  alt: "UGC"  },
];

const AssociationLogos = ({ isMobile, isTablet }) => {
  const isSmall = isMobile || isTablet;
  return (
    <section
      style={{
        background: "#fff",
        borderTop: "1px solid #f0f0f0",
        borderBottom: "1px solid #f0f0f0",
        padding: isMobile ? "24px 16px" : "28px 24px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="asso-row">
          <Reveal type="fade-up">
            <div
              style={{
                fontFamily: MONTSERRAT,
                fontSize: isMobile ? "0.78rem" : "0.88rem",
                lineHeight: 1.7, color: "#222",
                textAlign: isSmall ? "center" : "left",
                whiteSpace: isSmall ? "normal" : "nowrap",
                paddingRight: isSmall ? 0 : 32,
                flexShrink: 0,
              }}
            >
              <span style={{ fontWeight: 700 }}>Accreditations</span> That Build Trust.<br />
              <span style={{ fontWeight: 700 }}>Recognitions</span> That Build Futures.
            </div>
          </Reveal>

          {isSmall ? (
            <div style={{ width: 60, height: 1, background: "#ccc" }} />
          ) : (
            <div style={{ width: 1, height: 56, background: "#ccc", flexShrink: 0, marginRight: 40 }} />
          )}

          <div
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: isMobile ? 16 : isTablet ? 24 : 36,
              flexWrap: "wrap",
            }}
          >
            {assoLogos.map((logo, i) => (
              <Reveal key={i} delay={`delay-${(i + 1) * 100}`} type="scale">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  style={{
                    height: isMobile ? 44 : isTablet ? 56 : 72,
                    maxWidth: isMobile ? 64 : isTablet ? 80 : 110,
                    objectFit: "contain", opacity: 0.85,
                    transition: "opacity 0.3s, transform 0.3s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.opacity = "1";
                    e.currentTarget.style.transform = "scale(1.08)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.opacity = "0.85";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                  loading="lazy"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AssociationLogos;