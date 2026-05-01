import { useState, useEffect } from "react";
import { MONTSERRAT } from "../utils/constants.js";
import { injectStyles } from "../utils/injectStyles";

import Navbar          from "../components/Navbar.jsx";
import Hero            from "../components/Hero";
import Marquee         from "../components/Marquee";
import AssociationLogos from "../components/AssociationLogos";
import WhyChoose       from "../components/WhyChoose";
import CreativityBanner from "../components/CreativityBanner";
import ProgramOverview from "../components/ProgramOverview";
import Curriculum      from "../components/Curriculum";
import Careers         from "../components/Careers";
import StudioBanner    from "../components/StudioBanner";
import CampusGallery   from "../components/CampusGallery";
import Footer          from "../components/Footer";
import ScrollToTop     from "../components/ScrollToTop";

export default function Fashion() {
  const [isMobile,      setIsMobile]      = useState(false);
  const [isTablet,      setIsTablet]      = useState(false);
  const [scrolled,      setScrolled]      = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    injectStyles();

    const checkSize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 480);
      setIsTablet(w >= 480 && w < 1024);
    };
    checkSize();
    window.addEventListener("resize", checkSize);

    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("resize", checkSize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div style={{ fontFamily: MONTSERRAT, background: "#fff", minHeight: "100vh", overflowX: "hidden" }}>

      <Navbar scrolled={scrolled} />

      <Hero isMobile={isMobile} isTablet={isTablet} />

      <Marquee />

      <AssociationLogos isMobile={isMobile} isTablet={isTablet} />

      <WhyChoose isMobile={isMobile} isTablet={isTablet} />

      <CreativityBanner isMobile={isMobile} />

      <ProgramOverview isMobile={isMobile} isTablet={isTablet} />

      <Curriculum isMobile={isMobile} isTablet={isTablet} />

      <Careers isMobile={isMobile} />

      <StudioBanner isMobile={isMobile} />

      <CampusGallery />

      <Footer isMobile={isMobile} />

      <ScrollToTop visible={showScrollTop} />

    </div>
  );
}