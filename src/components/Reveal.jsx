import { useInView } from "../utils/constants";

const Reveal = ({ children, className = "", delay = "", type = "fade-up", style = {} }) => {
  const [ref, visible] = useInView();
  const animClass =
    type === "slide-left"  ? "anim-slide-left"  :
    type === "slide-right" ? "anim-slide-right"  :
    type === "scale"       ? "anim-scale-in"     :
    "anim-fade-up";
  return (
    <div
      ref={ref}
      className={`${className} opacity-0-init ${visible ? `${animClass} ${delay}` : ""}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default Reveal;