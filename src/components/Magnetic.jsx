import { useRef } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

/**
 * Gently pulls its child toward the pointer. Falls back to a plain wrapper
 * when the visitor prefers reduced motion.
 */
export default function Magnetic({ children, strength = 0.22, className = "" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const onMove = (event) => {
    if (reduced || event.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </span>
  );
}
