import { useEffect, useRef } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

const TAU = Math.PI * 2;
const LIME = "#b7f34a";
const DOT_COLOR = "#f2f2e9";

/**
 * Dot-matrix "LET'S TALK" sampled from real text in the browser, with a
 * lime square period and pointer ripples. The heading lives in the DOM for
 * assistive tech; the canvas is decorative. Static when motion is reduced.
 */
export default function DottedTalk() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots = [];
    let period = null;
    let visible = true;
    let hover = false;
    let energy = 0;
    let time = 0;
    let lastT = 0;
    let raf = 0;
    let dead = false;
    let resizeFrame = 0;
    const pointer = { x: -9999, y: -9999 };

    const draw = (ripple) => {
      if (dead) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const radius = Math.min(190, Math.max(74, width * 0.135));
      const amp = ripple ? energy : 0;
      const active = amp > 0.015;

      ctx.fillStyle = DOT_COLOR;
      ctx.globalAlpha = 0.9;
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        let x = d.x;
        let y = d.y;
        let r = d.r;
        if (active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            const fall = 1 - dist / radius;
            const fall2 = fall * fall;
            const wave = Math.sin(dist * 0.115 - time * 7.8 + d.phase);
            const push = amp * fall2 * (wave * 7.5 + 8.5);
            const nx = dx / (dist || 1);
            const ny = dy / (dist || 1);
            x = d.x + nx * push;
            y = d.y + ny * push;
            r = d.r * (1 + amp * fall * 0.5);
          }
        }
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      }

      if (period) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = LIME;
        ctx.shadowColor = "rgba(183, 243, 74, 0.75)";
        ctx.shadowBlur = 18;
        ctx.fillRect(period.x, period.y, period.w, period.h);
        ctx.shadowBlur = 0;
      }
    };

    const tick = (now) => {
      raf = 0;
      if (dead) return;
      if (!hover && energy < 0.02) {
        energy = 0;
        draw(false);
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      time += dt;
      if (hover) energy += (1 - energy) * Math.min(1, dt * 12);
      else energy *= Math.exp(-dt * 6.5);
      draw(true);
      if (hover || energy >= 0.02) raf = window.requestAnimationFrame(tick);
      else {
        energy = 0;
        draw(false);
      }
    };

    const startLoop = () => {
      if (reduced || raf || dead || !visible || document.hidden) return;
      lastT = performance.now();
      raf = window.requestAnimationFrame(tick);
    };

    const measureLayout = () => {
      const size = 100;
      const lines = width < 560 ? ["LET’S", "TALK"] : ["LET’S TALK"];
      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.round(width));
      off.height = Math.max(1, Math.round(height));
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return null;

      const setFont = (px) => {
        octx.font = `800 ${px}px "Poppins", "Space Grotesk Variable", sans-serif`;
        octx.textBaseline = "alphabetic";
        try {
          octx.letterSpacing = `${(-0.045 * px).toFixed(2)}px`;
        } catch {
          /* letterSpacing is progressive enhancement */
        }
      };

      setFont(size);
      const widths100 = lines.map((line) => octx.measureText(line).width);
      const maxW100 = Math.max(...widths100);
      const square100 = 13.5;
      const gap100 = 6;
      const groupW100 = maxW100 + gap100 + square100;
      const lineH100 = 82;
      const totalH100 = (lines.length - 1) * lineH100 + 78;
      const availW = width * 0.93;
      const availH = height * 0.86;
      const fontSize = Math.max(
        28,
        Math.min(availW / groupW100, availH / totalH100) * 100
      );

      setFont(fontSize);
      const widths = lines.map((line) => octx.measureText(line).width);
      const square = fontSize * 0.135;
      const gapP = fontSize * 0.06;
      const lineH = fontSize * 0.82;
      const blockH = (lines.length - 1) * lineH + fontSize * 0.78;
      const top = (height - blockH) / 2;
      const baseline0 = top + fontSize * 0.76;

      octx.clearRect(0, 0, width, height);
      octx.fillStyle = "#ffffff";
      lines.forEach((line, index) => {
        const groupWidth = widths[index] + gapP + square;
        const x = (width - groupWidth) / 2;
        octx.fillText(line, x, baseline0 + index * lineH);
      });

      let data;
      try {
        data = octx.getImageData(0, 0, width, height).data;
      } catch {
        return null;
      }

      const spacing = Math.max(4, Math.min(6.4, width / 200));
      const list = [];
      for (let gy = spacing / 2; gy < height; gy += spacing) {
        for (let gx = spacing / 2; gx < width; gx += spacing) {
          const ix = Math.min(width - 1, Math.floor(gx));
          const iy = Math.min(height - 1, Math.floor(gy));
          const alpha = data[(iy * width + ix) * 4 + 3];
          if (alpha < 96) continue;
          const strength = Math.min(1, alpha / 235);
          list.push({
            x: gx,
            y: gy,
            r: spacing * (0.16 + 0.2 * strength),
            phase: gx * 0.045 + gy * 0.07,
          });
        }
      }

      const lastIndex = lines.length - 1;
      const lastX = (width - (widths[lastIndex] + gapP + square)) / 2;
      const lastBaseline = baseline0 + lastIndex * lineH;

      return {
        spacing,
        dots: list,
        period: {
          x: lastX + widths[lastIndex] + gapP,
          y: lastBaseline - square,
          w: square,
          h: square,
        },
      };
    };

    const build = () => {
      const built = measureLayout();
      if (!built) {
        dots = [];
        period = null;
        draw(false);
        return;
      }
      dots = built.dots;
      period = built.period;
      draw(!reduced && hover && energy > 0.015);
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      if (nextW === width && nextH === height && canvas.width) return;
      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      build();
    };

    const setPointer = (event) => {
      const rect = wrap.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const onEnter = (event) => {
      if (reduced) return;
      hover = true;
      setPointer(event);
      startLoop();
    };
    const onMove = (event) => {
      if (reduced) return;
      hover = true;
      setPointer(event);
      if (!raf) {
        time = 0;
        startLoop();
      }
    };
    const onLeave = () => {
      hover = false;
    };

    const queueResize = () => {
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        resize();
      });
    };

    width = 0;
    height = 0;
    resize();

    const fontsReady =
      document.fonts && document.fonts.load
        ? document.fonts.load('800 100px "Poppins"').catch(() => {})
        : Promise.resolve();
    fontsReady.then(() => {
      if (!dead) build();
    });

    const ro = new ResizeObserver(queueResize);
    ro.observe(wrap);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (!visible && raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
          draw(false);
        } else if (visible && hover) {
          startLoop();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      } else if (hover) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (!reduced) {
      wrap.addEventListener("pointerenter", onEnter);
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      wrap.addEventListener("pointerdown", onEnter);
      wrap.addEventListener("pointerup", onLeave);
      wrap.addEventListener("pointercancel", onLeave);
    }

    return () => {
      dead = true;
      if (raf) window.cancelAnimationFrame(raf);
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointerdown", onEnter);
      wrap.removeEventListener("pointerup", onLeave);
      wrap.removeEventListener("pointercancel", onLeave);
    };
  }, [reduced]);

  return (
    <div className="talk" ref={wrapRef}>
      <h2 className="talk-sr sr-only">Let&apos;s talk.</h2>
      <canvas ref={canvasRef} className="talk-canvas" aria-hidden="true" />
    </div>
  );
}
