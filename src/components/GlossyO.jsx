import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import useReducedMotion from "../hooks/useReducedMotion";

/**
 * Original glossy 3D "o" for the hero wordmark.
 * Built procedurally with Three.js (extruded ring-letter + physical material).
 * Pauses off-screen and falls back to a static CSS letter when WebGL is missing.
 */
export default function GlossyO() {
  const mountRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    // Reduced motion still renders one static frame (see the render effect below).
    const mount = mountRef.current;
    if (!mount) return undefined;

    // Probe for WebGL before constructing the renderer: Three logs a console
    // error internally when context creation fails, so probe and release first.
    let probe = null;
    try {
      const probeCanvas = document.createElement("canvas");
      probe = probeCanvas.getContext("webgl2") || probeCanvas.getContext("webgl");
      probe?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      probe = null;
    }
    if (!probe) {
      setFailed(true);
      return undefined;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      if (!renderer.getContext()) throw new Error("WebGL unavailable");
    } catch {
      setFailed(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 0, 7.4);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    // Letter "o": outer ellipse with an inner counter, extruded with a rounded bevel.
    const shape = new THREE.Shape();
    shape.absellipse(0, 0, 0.86, 1.16, 0, Math.PI * 2, false, 0);
    const hole = new THREE.Path();
    hole.absellipse(0, 0.015, 0.34, 0.59, 0, Math.PI * 2, true, 0);
    shape.holes.push(hole);

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.19,
      bevelSize: 0.15,
      bevelSegments: 10,
      curveSegments: 72,
      steps: 1,
    });
    geometry.center();
    geometry.computeVertexNormals();

    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#a8ea37"),
      metalness: 0.42,
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      reflectivity: 1,
      envMapIntensity: 1.7,
      emissive: new THREE.Color("#16290a"),
      emissiveIntensity: 0.55,
    });

    const letter = new THREE.Mesh(geometry, material);
    letter.rotation.set(-0.1, -0.42, -0.1);
    scene.add(letter);

    // Soft inner core that gives the counter a little depth.
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0c1608"),
      metalness: 0.6,
      roughness: 0.22,
      envMapIntensity: 0.9,
    });
    const core = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.07, 20, 72), coreMat);
    core.scale.set(1, 1.68, 1);
    core.position.set(0, 0.01, 0.24);
    core.rotation.set(-0.1, -0.42, -0.1);
    letter.add(core);

    const key = new THREE.DirectionalLight(0xffffff, 3.4);
    key.position.set(-3, 4, 5);
    scene.add(key);

    const rim = new THREE.PointLight(0xd8ff93, 42, 14, 2);
    rim.position.set(3.5, 1.5, 3);
    scene.add(rim);

    const warm = new THREE.PointLight(0xfff4dd, 26, 14, 2);
    warm.position.set(-3, -2.5, 3.5);
    scene.add(warm);

    scene.add(new THREE.AmbientLight(0x93b86a, 0.55));

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let visible = true;
    let frame = 0;
    let running = false;
    let start = performance.now();

    const renderFrame = (now) => {
      const t = (now - start) / 1000;
      if (!reduced) {
        const sway = Math.sin(t * 0.7) * 0.16;
        const bob = Math.sin(t * 1.05) * 0.055;
        letter.rotation.y = -0.42 + sway + pointer.x * 0.42;
        letter.rotation.x = -0.1 + Math.sin(t * 0.55) * 0.05 + pointer.y * 0.26;
        letter.position.y = bob;
      } else {
        letter.rotation.set(-0.1, -0.42, -0.1);
        letter.position.y = 0;
      }
      renderer.render(scene, camera);
    };

    const loop = (now) => {
      if (!running) return;
      renderFrame(now);
      if (reduced) {
        running = false;
        return;
      }
      frame = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      start = performance.now();
      frame = window.requestAnimationFrame(loop);
    };
    const stopLoop = () => {
      running = false;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const w = Math.max(1, mount.clientWidth);
      const h = Math.max(1, mount.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderFrame(performance.now());
      setReady(true);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(mount);

    const onPointer = (event) => {
      if (event.pointerType === "touch") return;
      target.x = (event.clientX / window.innerWidth - 0.5) * 2;
      target.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // Damped pointer following inside the render loop via a second light rAF.
    let pointerFrame = 0;
    const followPointer = () => {
      pointer.x += (target.x - pointer.x) * 0.07;
      pointer.y += (target.y - pointer.y) * 0.07;
      if (Math.abs(target.x - pointer.x) > 0.001 || Math.abs(target.y - pointer.y) > 0.001) {
        pointerFrame = window.requestAnimationFrame(followPointer);
      } else {
        pointerFrame = 0;
      }
    };
    const onPointerFollow = () => {
      if (reduced) return;
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(followPointer);
    };
    window.addEventListener("pointermove", onPointerFollow, { passive: true });

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reduced) renderFrame(performance.now());
    else startLoop();

    return () => {
      stopLoop();
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointermove", onPointerFollow);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.remove(key, rim, warm);
      geometry.dispose();
      material.dispose();
      core.geometry.dispose();
      coreMat.dispose();
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [reduced]);

  if (failed) {
    return <span className="glossy-o-fallback">o</span>;
  }

  return (
    <span
      ref={mountRef}
      className={`glossy-o ${ready ? "is-ready" : ""}`}
      aria-hidden="true"
      data-webgl="true"
    />
  );
}
