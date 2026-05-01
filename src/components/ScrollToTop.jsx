const ScrollToTop = ({ visible }) => {
  return (
    <button
      id="scroll-top-btn"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed",
        bottom: 80,
        right: 24,
        zIndex: 991,
        width: 46,
        height: 46,
        borderRadius: "50%",
        background: visible
          ? "linear-gradient(135deg, #9b0c0a 0%, #c2090a 100%)"
          : "transparent",
        border: "2px solid #c2090a",
        boxShadow: visible ? "0 8px 24px rgba(194,9,10,0.5)" : "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.8)",
        transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)",
        pointerEvents: visible ? "auto" : "none",
      }}
      aria-label="Scroll to top"
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px) scale(1.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; }}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
};

export default ScrollToTop;