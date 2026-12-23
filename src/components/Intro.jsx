import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { SkipForward } from "lucide-react";
import { SIGNATURE_PATH, SIGNATURE_BOUNDS, SIGNATURE_VIEWBOX } from "../data/signature";

const EXIT_MS = 540;

export default function Intro({ onDone }) {
  const [leaving, setLeaving] = useState(false);
  const finishing = useRef(false);
  const timers = useRef([]);
  const clipRef = useRef(null);
  const nibRef = useRef(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const finish = useCallback(() => {
    if (finishing.current) return;
    finishing.current = true;
    clearTimers();
    doneRef.current?.();
  }, []);

  const skip = useCallback(() => {
    if (finishing.current || leaving) return;
    setLeaving(true);
    clearTimers();
    timers.current.push(window.setTimeout(finish, EXIT_MS));
  }, [finish, leaving]);

  useEffect(() => {
    document.body.classList.add("is-locked");
    const tween = gsap.timeline();
    if (clipRef.current) {
      tween.fromTo(
        clipRef.current,
        { attr: { width: 0 } },
        { attr: { width: SIGNATURE_BOUNDS.width + 60 }, duration: 1.02, ease: "power2.inOut" },
        0
      );
    }
    if (nibRef.current) {
      const startX = -18;
      const endX = SIGNATURE_BOUNDS.width + 18;
      tween.fromTo(
        nibRef.current,
        { attr: { cx: startX, cy: -140 } },
        {
          attr: { cx: endX },
          duration: 1.02,
          ease: "power2.inOut",
          keyframes: {
            cy: [-160, -250, -130, -240, -120, -170],
            easeEach: "sine.inOut",
          },
        },
        0
      );
    }
    tween.to({}, { duration: 0.16 });

    timers.current.push(window.setTimeout(() => setLeaving(true), 1360));
    timers.current.push(window.setTimeout(finish, 1360 + EXIT_MS + 30));

    const onKey = (event) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        skip();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimers();
      tween.kill();
      document.body.classList.remove("is-locked");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`intro ${leaving ? "is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Intro — Rithik S portfolio"
      onClick={skip}
    >
      <div className="intro-inner">
        <div className="intro-sig" aria-label="Rithik S">
          <svg viewBox={SIGNATURE_VIEWBOX} role="img" aria-label="Rithik S signature drawing">
            <defs>
              <clipPath id="intro-sig-clip">
                <rect
                  ref={clipRef}
                  x={SIGNATURE_BOUNDS.x - 30}
                  y={SIGNATURE_BOUNDS.y - 40}
                  width="0"
                  height={SIGNATURE_BOUNDS.height + 80}
                />
              </clipPath>
              <filter id="intro-nib-glow" x="-300%" y="-300%" width="700%" height="700%">
                <feGaussianBlur stdDeviation="22" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <g clipPath="url(#intro-sig-clip)">
              <path d={SIGNATURE_PATH} />
            </g>
            <circle
              ref={nibRef}
              cx={SIGNATURE_BOUNDS.x}
              cy={-140}
              r="20"
              fill="#e9ffb8"
              filter="url(#intro-nib-glow)"
              opacity="0.9"
            />
          </svg>
        </div>
        <p className="intro-label">Rithik S — Portfolio</p>
      </div>
      <button
        type="button"
        className="intro-skip"
        onClick={(event) => {
          event.stopPropagation();
          skip();
        }}
      >
        Skip intro <SkipForward aria-hidden="true" />
      </button>
    </div>
  );
}
