/**
 * Builds the hero's sculptural centrepiece as a real GLB asset.
 *
 *   node scripts/build-ink-datum.mjs
 *
 * The piece — "Ink Datum" — is a liquid-metal ribbon coiled around a deformed
 * obsidian core, accompanied by a cobalt glass orbit. Geometry is authored
 * procedurally, exported with Three's GLTFExporter and loaded at runtime with
 * drei's useGLTF. Run this script again if you want to re-sculpt the model.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, "../public/models/ink-datum.glb");

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function rotateAround(point, axis, angle) {
  // Rodrigues' rotation formula
  const v = point.clone();
  const k = axis;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const cross = new THREE.Vector3().crossVectors(k, v);
  const dot = k.dot(v);
  return v
    .multiplyScalar(cos)
    .add(cross.multiplyScalar(sin))
    .add(k.clone().multiplyScalar(dot * (1 - cos)));
}

/**
 * A cupped, twisted ribbon following a spiralling closed-ish path.
 */
function buildRibbon(options) {
  const {
    loops = 1.75,
    startAngle = 0,
    radius = 1.34,
    radiusAmp = 0.22,
    radiusFreq = 2,
    radiusPhase = 0.4,
    yAmp = 0.62,
    yFreq = 2,
    yPhase = 0,
    width = 0.5,
    twist = 1.35,
    twistPhase = 0,
    cup = 0.13,
    tiltX = 0,
    tiltZ = 0,
    segU = 220,
    segV = 14,
  } = options;

  const centerAt = (u) => {
    const theta = startAngle + u * Math.PI * 2 * loops;
    const r = radius + radiusAmp * Math.sin(theta * radiusFreq + radiusPhase);
    return new THREE.Vector3(
      Math.cos(theta) * r,
      Math.sin(theta * yFreq + yPhase) * yAmp,
      Math.sin(theta) * r
    );
  };

  const tilt = new THREE.Matrix4().makeRotationFromEuler(
    new THREE.Euler(tiltX, 0, tiltZ)
  );

  const positions = [];
  const uvs = [];
  const indices = [];
  const eps = 0.002;

  for (let iu = 0; iu <= segU; iu += 1) {
    const u = iu / segU;
    const theta = startAngle + u * Math.PI * 2 * loops;

    const c = centerAt(u);
    const before = centerAt(u - eps);
    const after = centerAt(u + eps);
    const tangent = after.sub(before).normalize();

    // radial direction, orthogonalised against the tangent
    const radial = new THREE.Vector3(Math.cos(theta), 0, Math.sin(theta));
    radial.addScaledVector(tangent, -radial.dot(tangent)).normalize();
    const binormal = new THREE.Vector3()
      .crossVectors(tangent, radial)
      .normalize();

    const twistAngle = theta * twist + twistPhase;
    const widthDir = rotateAround(radial, tangent, twistAngle).normalize();
    const normalDir = new THREE.Vector3()
      .crossVectors(tangent, widthDir)
      .normalize();
    if (normalDir.dot(binormal) < 0) normalDir.negate();

    // rounded tips at both ends of the ribbon
    const taper =
      smoothstep(0, 0.07, u) * (1 - smoothstep(0.93, 1, u));
    const halfWidth = width * 0.5 * (0.35 + 0.65 * taper);

    for (let iv = 0; iv <= segV; iv += 1) {
      const v = (iv / segV) * 2 - 1;
      const p = c
        .clone()
        .addScaledVector(widthDir, v * halfWidth)
        .addScaledVector(normalDir, (v * v - 0.33) * cup * taper);
      p.applyMatrix4(tilt);
      positions.push(p.x, p.y, p.z);
      uvs.push(u * loops, (v + 1) * 0.5);
    }
  }

  const row = segV + 1;
  for (let iu = 0; iu < segU; iu += 1) {
    for (let iv = 0; iv < segV; iv += 1) {
      const a = iu * row + iv;
      const b = a + row;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

function buildDatumCore(radius = 0.66, detail = 32) {
  const geometry = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i += 1) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    const flow =
      0.13 * Math.sin(n.x * 4.1 + 0.8) * Math.sin(n.y * 3.4 - 0.4) +
      0.08 * Math.sin(n.z * 5.6 + n.x * 2.2) +
      0.045 * Math.cos(n.y * 7.2 - n.z * 4.0);
    v.copy(n).multiplyScalar(radius * (1 + flow));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

function buildGlassOrbit(radius = 1.96, tube = 0.072) {
  const geometry = new THREE.TorusGeometry(radius, tube, 32, 220);
  geometry.computeVertexNormals();
  return geometry;
}

const ribbonChrome = buildRibbon({
  loops: 1.6,
  startAngle: 0.2,
  radius: 1.3,
  radiusAmp: 0.24,
  yAmp: 0.68,
  yFreq: 2,
  yPhase: 0.4,
  width: 0.72,
  twist: 1.15,
  twistPhase: 0.3,
  cup: 0.2,
  tiltX: 0.42,
  tiltZ: -0.3,
});

const ribbonCobalt = buildRibbon({
  loops: 1.35,
  startAngle: 1.7,
  radius: 1.52,
  radiusAmp: 0.18,
  radiusFreq: 2,
  radiusPhase: 1.2,
  yAmp: 0.5,
  yFreq: 3,
  yPhase: 1.1,
  width: 0.34,
  twist: 1.6,
  twistPhase: 1.3,
  cup: 0.1,
  tiltX: -0.38,
  tiltZ: 0.5,
});

const core = buildDatumCore(0.64, 28);
const glassOrbit = buildGlassOrbit(1.98, 0.07);

const group = new THREE.Group();
group.name = "InkDatum";

const add = (name, geometry) => {
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial());
  mesh.name = name;
  group.add(mesh);
};

add("RibbonChrome", ribbonChrome);
add("RibbonCobalt", ribbonCobalt);
add("DatumCore", core);
add("GlassOrbit", glassOrbit);

fs.mkdirSync(path.dirname(OUT), { recursive: true });

// GLTFExporter needs FileReader to pack the binary buffer; Node has Blob but
// not FileReader, so provide the tiny slice the exporter uses.
if (typeof globalThis.FileReader === "undefined") {
  globalThis.FileReader = class {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buffer) => {
        this.result = buffer;
        this.onloadend?.();
      });
    }
  };
}

const exporter = new GLTFExporter();
const result = await exporter.parseAsync(group, { binary: true });
fs.writeFileSync(OUT, Buffer.from(result));

const kb = (fs.statSync(OUT).size / 1024).toFixed(1);
const tris = [ribbonChrome, ribbonCobalt, core, glassOrbit].reduce(
  (sum, g) => sum + (g.index ? g.index.count : g.attributes.position.count) / 3,
  0
);
console.log(`Wrote ${path.relative(process.cwd(), OUT)} — ${kb} kB, ~${Math.round(tris)} triangles`);
