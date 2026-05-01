import { useState, useEffect, useRef } from "react";

export const MONTSERRAT = '"Montserrat", sans-serif';

export const indianStates = [
  "Andhra Pradesh","Assam","Bihar","Delhi","Gujarat","Haryana","Himachal Pradesh",
  "Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Odisha","Punjab",
  "Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","Uttarakhand","West Bengal",
];

/* ─── Scroll to hero form helper ─────────────────────────────────── */
export const scrollToHeroForm = () => {
  const formEl = document.getElementById("hero-enquiry-form");
  if (formEl) {
    formEl.scrollIntoView({ behavior: "smooth", block: "center" });
    formEl.style.transition = "box-shadow 0.3s";
    formEl.style.boxShadow = "0 0 0 4px rgba(194,9,10,0.5)";
    setTimeout(() => { formEl.style.boxShadow = "0 24px 80px rgba(0,0,0,0.5)"; }, 1200);
  }
};

/* ─── Intersection Observer hook ─────────────────────────────────── */
export const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
};