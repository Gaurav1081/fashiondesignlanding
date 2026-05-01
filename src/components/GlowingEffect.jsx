import { memo, useRef, useCallback, useEffect } from "react";

const GlowingEffect = memo(
  ({
    blur = 0,
    inactiveZone = 0.7,
    proximity = 0,
    spread = 20,
    glow = false,
    movementDuration = 2,
    borderWidth = 1,
    disabled = true,
    colors = ["#c2090a", "#ff2020", "#9b0c0a"],
  }) => {
    const containerRef = useRef(null);
    const lastPosition = useRef({ x: 0, y: 0 });
    const animationFrameRef = useRef(0);

    const handleMove = useCallback(
      (e) => {
        if (!containerRef.current) return;
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = requestAnimationFrame(() => {
          const element = containerRef.current;
          if (!element) return;
          const { left, top, width, height } = element.getBoundingClientRect();
          const mouseX = e?.x ?? lastPosition.current.x;
          const mouseY = e?.y ?? lastPosition.current.y;
          if (e) lastPosition.current = { x: mouseX, y: mouseY };
          const center = [left + width * 0.5, top + height * 0.5];
          const distanceFromCenter = Math.hypot(mouseX - center[0], mouseY - center[1]);
          const inactiveRadius = 0.5 * Math.min(width, height) * inactiveZone;
          if (distanceFromCenter < inactiveRadius) {
            element.style.setProperty("--active", "0");
            return;
          }
          const isActive =
            mouseX > left - proximity &&
            mouseX < left + width + proximity &&
            mouseY > top - proximity &&
            mouseY < top + height + proximity;
          element.style.setProperty("--active", isActive ? "1" : "0");
          if (!isActive) return;
          const currentAngle = parseFloat(element.style.getPropertyValue("--start")) || 0;
          let targetAngle =
            (180 * Math.atan2(mouseY - center[1], mouseX - center[0])) / Math.PI + 90;
          const angleDiff = ((targetAngle - currentAngle + 180) % 360) - 180;
          const newAngle = currentAngle + angleDiff;
          let start = null;
          const duration = movementDuration * 1000;
          const animStep = (ts) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            element.style.setProperty(
              "--start",
              String(currentAngle + (newAngle - currentAngle) * eased)
            );
            if (progress < 1) requestAnimationFrame(animStep);
          };
          requestAnimationFrame(animStep);
        });
      },
      [inactiveZone, proximity, movementDuration]
    );

    useEffect(() => {
      if (disabled) return;
      const handleScroll = () => handleMove();
      const handlePointerMove = (e) => handleMove(e);
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.body.addEventListener("pointermove", handlePointerMove, { passive: true });
      return () => {
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        window.removeEventListener("scroll", handleScroll);
        document.body.removeEventListener("pointermove", handlePointerMove);
      };
    }, [handleMove, disabled]);

    if (disabled) return null;

    const [c1, c2, c3] = colors;
    const gradient = `radial-gradient(circle, ${c1} 10%, transparent 20%),
      radial-gradient(circle at 40% 40%, ${c2} 5%, transparent 15%),
      radial-gradient(circle at 60% 60%, ${c1} 10%, transparent 20%),
      radial-gradient(circle at 40% 60%, ${c3} 10%, transparent 20%),
      repeating-conic-gradient(from 236.84deg at 50% 50%, ${c1} 0%, ${c2} 5%, ${c1} 10%, ${c3} 15%, ${c1} 20%)`;

    return (
      <div
        ref={containerRef}
        style={{
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          opacity: 1,
          filter: blur > 0 ? `blur(${blur}px)` : "none",
          "--blur": `${blur}px`,
          "--spread": spread,
          "--start": "0",
          "--active": "0",
          "--glowingeffect-border-width": `${borderWidth}px`,
        }}
      >
        <style>{`
          .glow-fashion::after {
            content: '';
            border-radius: inherit;
            position: absolute;
            inset: calc(-1 * var(--glowingeffect-border-width));
            border: var(--glowingeffect-border-width) solid transparent;
            background: ${gradient};
            background-attachment: fixed;
            opacity: var(--active);
            transition: opacity 0.3s;
            mask-clip: padding-box, border-box;
            mask-composite: exclude;
            -webkit-mask-clip: padding-box, border-box;
            -webkit-mask-composite: xor;
            mask-image: linear-gradient(transparent, transparent),
              conic-gradient(from calc((var(--start) - var(--spread)) * 1deg), transparent 0deg, white, transparent calc(var(--spread) * 2deg));
            -webkit-mask-image: linear-gradient(transparent, transparent),
              conic-gradient(from calc((var(--start) - var(--spread)) * 1deg), transparent 0deg, white, transparent calc(var(--spread) * 2deg));
          }
        `}</style>
        <div className="glow-fashion" style={{ borderRadius: "inherit", height: "100%" }} />
      </div>
    );
  }
);

export default GlowingEffect;