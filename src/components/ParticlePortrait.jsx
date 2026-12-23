import { useEffect, useRef, useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

const PORTRAIT_SRC = "/rithik-head.webp";
const TAU = Math.PI * 2;

/**
 * Halftone particle portrait of Rithik.
 * Samples the real headshot into dots that scatter and ripple around the
 * cursor, then settle back. Renders a single static frame when motion is
 * reduced, and stops its loop whenever the portrait scrolls off-screen.
 */
export default function ParticlePortrait() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setFailed(true);
      return undefined;
    }

    let raf = 0;
    let running = false;
    let visible = true;
    let timeStart = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let pointer = { x: -9999, y: -9999, active: false };
    let image = null;

    const drawStatic = () => {
      if (!particles.length) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fill();
      }
    };

    const drawFrame = (now) => {
      const t = (now - timeStart) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(150, Math.max(78, width * 0.3));
      const active = pointer.active;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        let x = p.x;
        let y = p.y;
        let r = p.r;

        if (active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            const falloff = Math.pow(1 - dist / radius, 2);
            const phase = Math.sin(dist * 0.09 - t * 5.4 + p.phase);
            const wave = 0.5 + 0.5 * phase;
            const push = falloff * (9 + 15 * wave);
            const nx = dx / (dist || 1);
            const ny = dy / (dist || 1);
            x = p.x + nx * push;
            y = p.y + ny * push - falloff * phase * 4.5;
            r = p.r * (1 + falloff * 0.6);
          }
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      }
    };

    const loop = (now) => {
      raf = 0;
      if (!running) return;
      drawFrame(now);
      if (running) raf = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduced || !pointer.active || !visible || document.hidden) return;
      running = true;
      raf = window.requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };

    const build = () => {
      if (!image) return;
      particles = [];
      const pad = 4;
      const scale = Math.min((width - pad * 2) / image.width, (height - pad * 2) / image.height);
      const dw = Math.max(1, Math.round(image.width * scale));
      const dh = Math.max(1, Math.round(image.height * scale));
      const ox = (width - dw) / 2;
      const oy = (height - dh) / 2;

      const off = document.createElement("canvas");
      off.width = dw;
      off.height = dh;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.clearRect(0, 0, dw, dh);
      octx.drawImage(image, 0, 0, dw, dh);
      let data;
      try {
        data = octx.getImageData(0, 0, dw, dh).data;
      } catch {
        setFailed(true);
        return;
      }

      const gap = width < 380 ? 3.8 : width < 520 ? 4.2 : 4.8;
      for (let gy = gap / 2; gy < dh; gy += gap) {
        for (let gx = gap / 2; gx < dw; gx += gap) {
          const ix = Math.min(dw - 1, Math.floor(gx));
          const iy = Math.min(dh - 1, Math.floor(gy));
          const idx = (iy * dw + ix) * 4;
          const alpha = data[idx + 3];
          if (alpha < 70) continue;
          const lum =
            (0.2126 * data[idx] + 0.7152 * data[idx + 1] + 0.0722 * data[idx + 2]) / 255;
          // Lift the mid-tones so skin and facial features stay legible next to
          // the lighter hair, then map brightness to both dot size and tone.
          const boosted = Math.pow(lum, 0.55);
          const tone = Math.round(140 + boosted * 115);
          const radius = gap * (0.16 + boosted * 0.22);
          particles.push({
            x: ox + gx,
            y: oy + gy,
            r: radius,
            color: `rgb(${tone}, ${tone}, ${Math.max(150, tone - 6)})`,
            phase: gx * 0.045 + gy * 0.03,
          });
        }
      }

      drawStatic();
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      build();
    };

    const setPointer = (event) => {
      const rect = wrap.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const onEnter = (event) => {
      if (reduced) return;
      pointer.active = true;
      setPointer(event);
      if (!running) timeStart = performance.now();
      start();
      if (!running) drawFrame(performance.now());
    };
    const onMove = (event) => {
      if (reduced) return;
      if (!pointer.active) {
        pointer.active = true;
        if (!running) timeStart = performance.now();
      }
      setPointer(event);
      if (!running) start();
      if (!running) drawFrame(performance.now());
    };
    const onLeave = () => {
      pointer.active = false;
      stop();
      drawStatic();
    };

    const loadImage = new Image();
    loadImage.decoding = "async";
    loadImage.onload = () => {
      image = loadImage;
      resize();
    };
    loadImage.onerror = () => setFailed(true);
    loadImage.src = PORTRAIT_SRC;

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (!visible) stop();
        else if (pointer.active) start();
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (pointer.active) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (!reduced) {
      wrap.addEventListener("pointerenter", onEnter);
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      wrap.addEventListener("pointercancel", onLeave);
    }

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointercancel", onLeave);
    };
  }, [reduced]);

  return (
    <figure className={`portrait ${failed ? "is-failed" : ""}`}>
      <div className="portrait-stage" ref={wrapRef}>
        <span className="portrait-halo" aria-hidden="true" />
        {failed ? (
          <img
            className="portrait-fallback"
            src={PORTRAIT_SRC}
            alt="Portrait of Rithik S"
            width="584"
            height="620"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <canvas
            ref={canvasRef}
            className="portrait-canvas"
            role="img"
            aria-label="Halftone particle portrait of Rithik S"
          />
        )}
        <span className="portrait-tag" aria-hidden="true">
          Rithik S
        </span>
      </div>
      <figcaption className="portrait-caption">
        Ooty, Tamil Nadu · India
        <span aria-hidden="true">✦</span>
        Available for internships &amp; freelance
      </figcaption>
    </figure>
  );
}
