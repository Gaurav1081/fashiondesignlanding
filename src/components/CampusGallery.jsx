import { MONTSERRAT } from "../utils/constants";
import Reveal from "./Reveal";

import camp1  from "../assets/Campus/img 1.png";
import camp2  from "../assets/Campus/img 2.png";
import camp3  from "../assets/Campus/img 3.png";
import camp4  from "../assets/Campus/img 4.png";
import camp5  from "../assets/Campus/img 5.png";
import camp6  from "../assets/Campus/img 6.jpeg";
import camp7  from "../assets/Campus/img 7.jpeg";
import camp8  from "../assets/Campus/img 8.jpeg";
import camp9  from "../assets/Campus/img 9.jpeg";
import camp10 from "../assets/Campus/img 10.jpeg";
import camp11 from "../assets/Campus/img 11.jpeg";
import camp12 from "../assets/Campus/img 12.jpeg";
import camp13 from "../assets/Campus/img 13.jpeg";
import camp14 from "../assets/Campus/img 14.jpeg";

const galleryImages = [
  camp1, camp2, camp3, camp4, camp5, camp6, camp7,
  camp8, camp9, camp10, camp11, camp12, camp13, camp14,
];

const CampusGallery = () => {
  return (
    <section style={{ background: "#0a0a0a", padding: "80px 0", overflow: "hidden" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto 32px", padding: "0 24px" }}>
        <Reveal style={{ textAlign: "center" }}>
          <span className="section-tag" style={{ textAlign: "center" }}>Campus Life</span>
          <h2
            style={{
              fontFamily: MONTSERRAT, color: "#fff",
              fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 700,
            }}
          >
            A Glimpse Into Our World
          </h2>
        </Reveal>
      </div>

      {/* Row 1 — forward */}
      <div style={{ overflow: "hidden", marginBottom: 16 }}>
        <div
          style={{
            display: "flex", width: "max-content",
            animation: "marquee 30s linear infinite",
            gap: 16, padding: "0 8px",
          }}
        >
          {[...galleryImages.slice(0, 7), ...galleryImages.slice(0, 7)].map((img, i) => (
            <div key={i} style={{ width: 280, height: 180 }}>
              <img
                src={img} alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — reverse */}
      <div style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex", width: "max-content",
            animation: "marquee 38s linear infinite reverse",
            gap: 16, padding: "0 8px",
          }}
        >
          {[...galleryImages.slice(7), ...galleryImages.slice(7)].map((img, i) => (
            <div key={i} style={{ width: 280, height: 180 }}>
              <img
                src={img} alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CampusGallery;