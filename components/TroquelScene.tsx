"use client";

import {
  useRef,
  useEffect,
  Suspense,
  useMemo,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, Line, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";

/* ═══════════════════════════════════════════════════════════════════════
   PARAMETRIC DIE BLUEPRINT — TROQUEL DE CORTE PLANO (2 CAVIDADES × 8)
   Todas las coordenadas comparten el mismo sistema en el plano XZ.
   Eje vertical Y representa la elevación Z CAD (0 -> +150u -> +300u).
   ═══════════════════════════════════════════════════════════════════════ */
const BOARD_W = 5.6;
const BOARD_D = 3.7;
const BOARD_H = 0.16;
const CORNER_R = 0.14;

const LAYER2_REST_Y = 1.28; // Representa Z = +150 u
const LAYER3_REST_Y = 2.56; // Representa Z = +300 u

interface CircleDie {
  x: number;
  z: number;
  hasBar?: boolean;
}

interface Segment {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  kind?: "cut" | "crease";
}

interface Strip {
  x: number;
  z: number;
  w: number;
  d: number;
}

// 16 troqueles circulares concéntricos (8 por cavidad), 2 superiores con barra transversal
const BAY_OFFSET_X = 1.14;
const LOCAL_CIRCLES: CircleDie[] = [
  { x: -0.54, z: -0.36, hasBar: true },
  { x: 0.02, z: -0.58, hasBar: true },
  { x: -0.54, z: 0.22 },
  { x: 0.02, z: -0.02 },
  { x: 0.56, z: -0.26 },
  { x: 0.02, z: 0.54 },
  { x: 0.56, z: 0.30 },
  { x: -0.52, z: 0.70 },
];

const DIE_CIRCLES: CircleDie[] = [
  ...LOCAL_CIRCLES.map((c) => ({ ...c, x: -BAY_OFFSET_X + c.x })),
  ...LOCAL_CIRCLES.map((c) => ({ ...c, x: BAY_OFFSET_X + c.x })),
];

const R_OUTER = 0.235;
const R_INNER = 0.132;

// Segmentos de flejes perimetrales, tabiques centrales y aletas escalonadas
function buildPerimeterSegments(): Segment[] {
  const segs: Segment[] = [];
  const addRect = (xMin: number, xMax: number, zMin: number, zMax: number) => {
    segs.push({ x1: xMin, z1: zMin, x2: xMax, z2: zMin });
    segs.push({ x1: xMax, z1: zMin, x2: xMax, z2: zMax });
    segs.push({ x1: xMax, z1: zMax, x2: xMin, z2: zMax });
    segs.push({ x1: xMin, z1: zMax, x2: xMin, z2: zMin });
  };

  // Cavidad izquierda y cavidad derecha principales
  addRect(-2.06, -0.20, -0.96, 0.98);
  addRect(0.20, 2.06, -0.96, 0.98);

  // Espina central y puente superior/inferior
  segs.push({ x1: 0, z1: -1.36, x2: 0, z2: 1.06, kind: "crease" });
  segs.push({ x1: -0.20, z1: -1.14, x2: 0.20, z2: -1.14 });
  segs.push({ x1: -0.20, z1: 1.08, x2: 0.20, z2: 1.08 });
  segs.push({ x1: -0.20, z1: -0.96, x2: 0.20, z2: -0.96 });

  // Aletas superiores escalonadas (dejando libre el asa superior en z = -1.52)
  const topWing = (sign: -1 | 1) => {
    const xA = sign * 0.28;
    const xB = sign * 1.48;
    const xC = sign * 1.88;
    segs.push({ x1: xA, z1: -0.96, x2: xA, z2: -1.26 });
    segs.push({ x1: xA, z1: -1.26, x2: xB, z2: -1.26 });
    segs.push({ x1: xB, z1: -1.26, x2: xB, z2: -1.10 });
    segs.push({ x1: xB, z1: -1.10, x2: xC, z2: -1.10 });
    segs.push({ x1: xC, z1: -1.10, x2: xC, z2: -0.96 });
    // Pestañas superiores
    segs.push({ x1: sign * 0.88, z1: -1.26, x2: sign * 0.88, z2: -1.38 });
    segs.push({ x1: sign * 2.06, z1: -0.96, x2: sign * 2.38, z2: -0.96 });
  };
  topWing(-1);
  topWing(1);

  // Aletas inferiores escalonadas
  const bottomWing = (sign: -1 | 1) => {
    const xA = sign * 0.26;
    const xB = sign * 0.72;
    const xC = sign * 1.66;
    const xD = sign * 1.98;
    segs.push({ x1: xA, z1: 0.98, x2: xA, z2: 1.24 });
    segs.push({ x1: xA, z1: 1.24, x2: xB, z2: 1.24 });
    segs.push({ x1: xB, z1: 1.24, x2: xB, z2: 1.38 });
    segs.push({ x1: xB, z1: 1.38, x2: xC, z2: 1.38 });
    segs.push({ x1: xC, z1: 1.38, x2: xC, z2: 1.18 });
    segs.push({ x1: xC, z1: 1.18, x2: xD, z2: 1.18 });
    segs.push({ x1: xD, z1: 1.18, x2: xD, z2: 0.98 });
  };
  bottomWing(-1);
  bottomWing(1);

  // Solapas laterales escalonadas izquierda y derecha
  const sideWing = (sign: -1 | 1) => {
    const xIn = sign * 2.06;
    const xMid = sign * 2.28;
    const xOut = sign * 2.46;
    segs.push({ x1: xIn, z1: -0.78, x2: xMid, z2: -0.78 });
    segs.push({ x1: xMid, z1: -0.78, x2: xMid, z2: -0.44 });
    segs.push({ x1: xMid, z1: -0.44, x2: xOut, z2: -0.44 });
    segs.push({ x1: xOut, z1: -0.44, x2: xOut, z2: 0.44 });
    segs.push({ x1: xOut, z1: 0.44, x2: xMid, z2: 0.44 });
    segs.push({ x1: xMid, z1: 0.44, x2: xMid, z2: 0.80 });
    segs.push({ x1: xMid, z1: 0.80, x2: xIn, z2: 0.80 });
    // Dedos de anclaje laterales
    segs.push({ x1: xMid, z1: -0.14, x2: sign * 2.58, z2: -0.14 });
    segs.push({ x1: xMid, z1: 0.16, x2: sign * 2.58, z2: 0.16 });
  };
  sideWing(-1);
  sideWing(1);

  return segs;
}

const PERIMETER_SEGMENTS = buildPerimeterSegments();

// Tiras verdes perimetrales (Capa 3)
const GREEN_STRIPS: Strip[] = [
  // Espina central doble tira verde
  { x: -0.09, z: 0.01, w: 0.075, d: 1.82 },
  { x: 0.09, z: 0.01, w: 0.075, d: 1.82 },
  // Bordes internos de cada cavidad (izquierda y derecha)
  { x: -1.13, z: -0.89, w: 1.72, d: 0.065 },
  { x: -1.13, z: 0.91, w: 1.72, d: 0.065 },
  { x: -1.99, z: 0.01, w: 0.065, d: 1.78 },
  { x: -0.27, z: 0.01, w: 0.065, d: 1.78 },
  { x: 1.13, z: -0.89, w: 1.72, d: 0.065 },
  { x: 1.13, z: 0.91, w: 1.72, d: 0.065 },
  { x: 0.27, z: 0.01, w: 0.065, d: 1.78 },
  { x: 1.99, z: 0.01, w: 0.065, d: 1.78 },
  // Tiras verdes en las alas superiores e inferiores y laterales
  { x: -0.88, z: -1.18, w: 1.12, d: 0.06 },
  { x: 0.88, z: -1.18, w: 1.12, d: 0.06 },
  { x: -1.19, z: 1.29, w: 0.84, d: 0.06 },
  { x: 1.19, z: 1.29, w: 0.84, d: 0.06 },
  { x: -2.35, z: 0.0, w: 0.065, d: 0.78 },
  { x: 2.35, z: 0.0, w: 0.065, d: 0.78 },
];

// Bloques grises de amortiguación perimetrales (Capa 3)
const GRAY_BLOCKS: Strip[] = [
  { x: -2.18, z: -0.60, w: 0.11, d: 0.24 },
  { x: -2.18, z: 0.62, w: 0.11, d: 0.24 },
  { x: 2.18, z: -0.60, w: 0.11, d: 0.24 },
  { x: 2.18, z: 0.62, w: 0.11, d: 0.24 },
  { x: -1.68, z: -1.03, w: 0.28, d: 0.09 },
  { x: 1.68, z: -1.03, w: 0.28, d: 0.09 },
  { x: -0.49, z: 1.12, w: 0.34, d: 0.10 },
  { x: 0.49, z: 1.12, w: 0.34, d: 0.10 },
  { x: -1.82, z: 1.08, w: 0.22, d: 0.10 },
  { x: 1.82, z: 1.08, w: 0.22, d: 0.10 },
  { x: 0.0, z: -1.24, w: 0.28, d: 0.10 },
  { x: 0.0, z: 1.20, w: 0.28, d: 0.10 },
];

// Agujeros de fijación en la madera
const MOUNTING_HOLES: [number, number][] = [
  [-2.52, -1.56],
  [2.52, -1.56],
  [-2.52, 1.56],
  [2.52, 1.56],
  [-0.56, -1.52],
  [0.56, -1.52],
  [-2.18, -0.96],
  [2.18, -0.96],
  [0.0, -0.58],
  [0.0, 0.62],
];

// Puntos para líneas de proyección axial (dashed alignment lines)
const PROJECTION_ANCHORS: { x: number; z: number; maxLayer: 2 | 3 }[] = [
  { x: -2.52, z: -1.56, maxLayer: 2 },
  { x: 2.52, z: -1.56, maxLayer: 2 },
  { x: -2.52, z: 1.56, maxLayer: 2 },
  { x: 2.52, z: 1.56, maxLayer: 2 },
  { x: -2.06, z: -0.96, maxLayer: 3 },
  { x: 2.06, z: -0.96, maxLayer: 3 },
  { x: -2.06, z: 0.98, maxLayer: 3 },
  { x: 2.06, z: 0.98, maxLayer: 3 },
  { x: -BAY_OFFSET_X + 0.02, z: -0.02, maxLayer: 3 },
  { x: BAY_OFFSET_X + 0.02, z: -0.02, maxLayer: 3 },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* ═══════════════════════════════════════════════════════════════════════
   TEXTURA PROCEDURAL PARA BASE DE MADERA + MARCAS DE REFERENCIA LÁSER
   ═══════════════════════════════════════════════════════════════════════ */
function createWoodBoardTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 680;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Base clara de abedul finlandés
  ctx.fillStyle = "#E6CEAA";
  ctx.fillRect(0, 0, w, h);

  // Vetas orgánicas deterministas
  let seed = 101;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 110; i++) {
    const y = (i / 109) * h;
    const alpha = 0.035 + rand() * 0.085;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 24) {
      ctx.lineTo(x, y + Math.sin(x * 0.018 + i * 0.5) * 3.5);
    }
    ctx.strokeStyle = rand() > 0.45 ? `rgba(148, 102, 52, ${alpha})` : `rgba(255, 245, 226, ${alpha * 0.9})`;
    ctx.lineWidth = 0.7 + rand() * 1.6;
    ctx.stroke();
  }

  // Nudos sutiles de abedul
  const knots = [
    [w * 0.16, h * 0.24, 18],
    [w * 0.82, h * 0.72, 22],
    [w * 0.48, h * 0.86, 14],
  ];
  for (const [kx, ky, kr] of knots) {
    const grad = ctx.createRadialGradient(kx, ky, 2, kx, ky, kr);
    grad.addColorStop(0, "rgba(120, 76, 36, 0.22)");
    grad.addColorStop(1, "rgba(120, 76, 36, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(kx - kr, ky - kr, kr * 2, kr * 2);
  }

  // Marca central grabada por láser ("CANAL 6")
  ctx.save();
  ctx.translate(w * 0.5, h * 0.53);
  ctx.strokeStyle = "rgba(74, 46, 22, 0.72)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -14, 13, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(74, 46, 22, 0.78)";
  ctx.font = "600 13px monospace";
  ctx.textAlign = "center";
  ctx.fillText("CANAL 6", 0, 12);
  ctx.restore();

  // Marca inferior derecha grabada ("CARA IMPRESA / CARA TROQUEL")
  ctx.save();
  ctx.fillStyle = "rgba(74, 46, 22, 0.75)";
  ctx.font = "700 13px monospace";
  ctx.textAlign = "center";
  ctx.fillText("CARA IMPRESA", w * 0.76, h * 0.88);
  ctx.fillText("CARA TROQUEL", w * 0.76, h * 0.915);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ═══════════════════════════════════════════════════════════════════════
   CAPA 1: BASE DE MADERA CONTRACHAPADA (Z = 0)
   ═══════════════════════════════════════════════════════════════════════ */
function WoodBoardLayer() {
  const { boardGeo, laserSlotGeos, holeRingGeo } = useMemo(() => {
    const hw = BOARD_W / 2;
    const hd = BOARD_D / 2;
    const r = CORNER_R;

    const shape = new THREE.Shape();
    shape.moveTo(-hw + r, -hd);
    shape.lineTo(hw - r, -hd);
    shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
    shape.lineTo(hw, hd - r);
    shape.quadraticCurveTo(hw, hd, hw - r, hd);
    // 3 muescas inferiores de registro (en borde frontal +hd)
    const notches = [1.4, 0.0, -1.4];
    for (const nx of notches) {
      shape.lineTo(nx + 0.07, hd);
      shape.lineTo(nx + 0.05, hd - 0.09);
      shape.lineTo(nx - 0.05, hd - 0.09);
      shape.lineTo(nx - 0.07, hd);
    }
    shape.lineTo(-hw + r, hd);
    shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
    shape.lineTo(-hw, -hd + r);
    shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
    shape.closePath();

    // Orificio superior de agarre (píldora en z = -1.52, Y de shape es -Z)
    const handle = new THREE.Path();
    const hx = 0.28;
    const hz = 1.52; // +1.52 en shape Y = -1.52 en world Z al rotar -PI/2 en X
    const hr = 0.085;
    handle.moveTo(-hx + hr, hz - hr);
    handle.lineTo(hx - hr, hz - hr);
    handle.absarc(hx - hr, hz, hr, -Math.PI / 2, Math.PI / 2, false);
    handle.lineTo(-hx + hr, hz + hr);
    handle.absarc(-hx + hr, hz, hr, Math.PI / 2, (Math.PI * 3) / 2, false);
    shape.holes.push(handle);

    // 16 perforaciones circulares de los troqueles (calados de luz en madera)
    for (const c of DIE_CIRCLES) {
      const hole = new THREE.Path();
      hole.absarc(c.x, -c.z, R_INNER * 0.96, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }

    const boardGeo = new THREE.ExtrudeGeometry(shape, {
      depth: BOARD_H,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2,
    });
    boardGeo.rotateX(-Math.PI / 2);

    // Ranuras grabadas por láser coincidiendo con todos los flejes
    const laserSlotGeos = PERIMETER_SEGMENTS.map((s) => {
      const dx = s.x2 - s.x1;
      const dz = s.z2 - s.z1;
      const len = Math.hypot(dx, dz);
      const angle = Math.atan2(dx, dz);
      return {
        x: (s.x1 + s.x2) / 2,
        z: (s.z1 + s.z2) / 2,
        len,
        angle,
      };
    });

    const holeRingGeo = new THREE.CylinderGeometry(0.035, 0.035, BOARD_H + 0.006, 16);

    return { boardGeo, laserSlotGeos, holeRingGeo };
  }, []);

  const woodTex = useMemo(
    () => (typeof window !== "undefined" ? createWoodBoardTexture() : null),
    []
  );

  const woodMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E4C9A1",
        map: woodTex,
        roughness: 0.65,
        metalness: 0.02,
      }),
    [woodTex]
  );

  const laserSlotMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#3A2210",
        roughness: 0.95,
        metalness: 0,
      }),
    []
  );

  const metalInsertMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#8D959E",
        roughness: 0.35,
        metalness: 0.85,
      }),
    []
  );

  const circleKerfOuterGeo = useMemo(
    () => new THREE.RingGeometry(R_OUTER - 0.012, R_OUTER + 0.012, 36),
    []
  );
  const circleKerfInnerGeo = useMemo(
    () => new THREE.RingGeometry(R_INNER - 0.011, R_INNER + 0.011, 28),
    []
  );

  return (
    <group name="Capa_1_Base_Madera">
      {/* Tablero principal de contrachapado */}
      <mesh geometry={boardGeo} material={woodMat} castShadow receiveShadow position={[0, -BOARD_H, 0]} />

      {/* Capas visibles del contrachapado en el canto frontal y laterales */}
      {[0.03, 0.065, 0.10, 0.135].map((hOff, idx) => (
        <mesh
          key={`ply-${idx}`}
          position={[0, -BOARD_H + hOff, BOARD_D / 2 + 0.004]}
        >
          <boxGeometry args={[BOARD_W - CORNER_R * 2, 0.009, 0.004]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#8B5E34" : "#B58758"} roughness={0.85} />
        </mesh>
      ))}

      {/* Ranuras láser rectas sobre la cara superior (Y = 0.002) */}
      {laserSlotGeos.map((seg, i) => (
        <mesh
          key={`slot-${i}`}
          position={[seg.x, 0.003, seg.z]}
          rotation={[0, seg.angle, 0]}
          material={laserSlotMat}
        >
          <boxGeometry args={[0.024, 0.004, seg.len + 0.016]} />
        </mesh>
      ))}

      {/* Ranuras láser circulares para los 16 anillos */}
      {DIE_CIRCLES.map((c, i) => (
        <group key={`ck-${i}`} position={[c.x, 0.004, c.z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={circleKerfOuterGeo} material={laserSlotMat} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={circleKerfInnerGeo} material={laserSlotMat} />
          {c.hasBar && (
            <mesh material={laserSlotMat}>
              <boxGeometry args={[R_INNER * 1.9, 0.004, 0.022]} />
            </mesh>
          )}
        </group>
      ))}

      {/* Agujeros de fijación con casquillo metálico */}
      {MOUNTING_HOLES.map(([hx, hz], i) => (
        <mesh
          key={`mh-${i}`}
          position={[hx, -BOARD_H / 2, hz]}
          geometry={holeRingGeo}
          material={metalInsertMat}
        />
      ))}
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   CAPA 2: FLEJES Y CUCHILLAS DE ACERO (Z = +150 u en Exploded View)
   ═══════════════════════════════════════════════════════════════════════ */
function SteelRulesLayer() {
  const { steelMat, edgeHighlightMat, outerRingGeo, innerRingGeo, barGeo } = useMemo(() => {
    const steelMat = new THREE.MeshPhysicalMaterial({
      color: "#C4CAD2",
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 0.45,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.5,
    });

    const edgeHighlightMat = new THREE.MeshPhysicalMaterial({
      color: "#F3F6FA",
      metalness: 0.98,
      roughness: 0.05,
      envMapIntensity: 1.8,
    });

    const makeRingTube = (radius: number, thickness: number, height: number) => {
      const shape = new THREE.Shape();
      shape.absarc(0, 0, radius + thickness / 2, 0, Math.PI * 2, false);
      const hole = new THREE.Path();
      hole.absarc(0, 0, radius - thickness / 2, 0, Math.PI * 2, true);
      shape.holes.push(hole);
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: height,
        bevelEnabled: false,
        curveSegments: 32,
      });
      geo.rotateX(-Math.PI / 2);
      return geo;
    };

    const outerRingGeo = makeRingTube(R_OUTER, 0.020, 0.16);
    const innerRingGeo = makeRingTube(R_INNER, 0.018, 0.16);
    const barGeo = new THREE.BoxGeometry(R_INNER * 1.92, 0.16, 0.020);

    return { steelMat, edgeHighlightMat, outerRingGeo, innerRingGeo, barGeo };
  }, []);

  const segTransforms = useMemo(() => {
    return PERIMETER_SEGMENTS.map((s) => {
      const dx = s.x2 - s.x1;
      const dz = s.z2 - s.z1;
      return {
        x: (s.x1 + s.x2) / 2,
        z: (s.z1 + s.z2) / 2,
        len: Math.hypot(dx, dz),
        angle: Math.atan2(dx, dz),
        height: s.kind === "crease" ? 0.13 : 0.16,
      };
    });
  }, []);

  return (
    <group name="Capa_2_Flejes_Acero">
      {/* Flejes perimetrales y tabiques */}
      {segTransforms.map((seg, i) => (
        <group
          key={`rule-${i}`}
          position={[seg.x, seg.height / 2, seg.z]}
          rotation={[0, seg.angle, 0]}
        >
          <mesh material={steelMat} castShadow receiveShadow>
            <boxGeometry args={[0.020, seg.height, seg.len + 0.018]} />
          </mesh>
          {/* Filo superior brillante */}
          <mesh position={[0, seg.height / 2 + 0.004, 0]} material={edgeHighlightMat}>
            <boxGeometry args={[0.008, 0.008, seg.len + 0.018]} />
          </mesh>
        </group>
      ))}

      {/* 16 troqueles circulares concéntricos */}
      {DIE_CIRCLES.map((c, i) => (
        <group key={`steel-c-${i}`} position={[c.x, 0, c.z]}>
          <mesh geometry={outerRingGeo} material={steelMat} castShadow receiveShadow />
          <mesh geometry={innerRingGeo} material={steelMat} castShadow receiveShadow />
          {c.hasBar && (
            <mesh position={[0, 0.08, 0]} geometry={barGeo} material={steelMat} castShadow receiveShadow />
          )}
        </group>
      ))}
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   CAPA 3: GOMAS Y CAUCHOS DE EXPULSIÓN (Z = +300 u en Exploded View)
   ═══════════════════════════════════════════════════════════════════════ */
function EjectionRubbersLayer() {
  const { greenMat, grayMat, blackRubberMat, outerRubberGeo, innerGrayGeo, barSplitGeo } =
    useMemo(() => {
      const greenMat = new THREE.MeshStandardMaterial({
        color: "#22A97A",
        roughness: 0.72,
        metalness: 0.02,
      });

      const grayMat = new THREE.MeshStandardMaterial({
        color: "#9EA5AE",
        roughness: 0.78,
        metalness: 0.02,
      });

      const blackRubberMat = new THREE.MeshStandardMaterial({
        color: "#26282A",
        roughness: 0.86,
        metalness: 0.02,
      });

      const makeRing = (rIn: number, rOut: number, height: number) => {
        const shape = new THREE.Shape();
        shape.absarc(0, 0, rOut, 0, Math.PI * 2, false);
        const hole = new THREE.Path();
        hole.absarc(0, 0, rIn, 0, Math.PI * 2, true);
        shape.holes.push(hole);
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth: height,
          bevelEnabled: true,
          bevelThickness: 0.008,
          bevelSize: 0.006,
          bevelSegments: 2,
          curveSegments: 32,
        });
        geo.rotateX(-Math.PI / 2);
        return geo;
      };

      const outerRubberGeo = makeRing(R_INNER + 0.032, R_OUTER - 0.016, 0.11);
      const innerGrayGeo = makeRing(R_INNER * 0.45, R_INNER - 0.016, 0.105);
      const barSplitGeo = new THREE.BoxGeometry(R_INNER * 1.45, 0.105, 0.048);

      return { greenMat, grayMat, blackRubberMat, outerRubberGeo, innerGrayGeo, barSplitGeo };
    }, []);

  return (
    <group name="Capa_3_Gomas_Expulsion">
      {/* Tiras verdes perimetrales y espina central */}
      {GREEN_STRIPS.map((s, i) => (
        <mesh
          key={`gs-${i}`}
          position={[s.x, 0.052, s.z]}
          material={greenMat}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[s.w, 0.104, s.d]} />
        </mesh>
      ))}

      {/* Bloques grises de amortiguación */}
      {GRAY_BLOCKS.map((b, i) => (
        <mesh
          key={`gb-${i}`}
          position={[b.x, 0.052, b.z]}
          material={grayMat}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[b.w, 0.104, b.d]} />
        </mesh>
      ))}

      {/* Anillos gruesos de caucho negro con núcleo gris */}
      {DIE_CIRCLES.map((c, i) => (
        <group key={`rb-c-${i}`} position={[c.x, 0, c.z]}>
          <mesh geometry={outerRubberGeo} material={blackRubberMat} castShadow receiveShadow />
          <mesh geometry={innerGrayGeo} material={grayMat} castShadow receiveShadow />
          {c.hasBar && (
            <mesh position={[0, 0.052, 0]} geometry={barSplitGeo} material={grayMat} castShadow />
          )}
        </group>
      ))}
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   LÍNEAS DE PROYECCIÓN AXIAL (Dashed Alignment Lines)
   ═══════════════════════════════════════════════════════════════════════ */
function AxialProjectionLines({
  layer2Y,
  layer3Y,
}: {
  layer2Y: React.MutableRefObject<number>;
  layer3Y: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    // Mostrar las líneas mientras haya separación entre capas
    const separation = Math.max(layer2Y.current, layer3Y.current);
    groupRef.current.visible = separation > 0.18;
  });

  return (
    <group ref={groupRef}>
      {PROJECTION_ANCHORS.map((a, idx) => {
        const topY = a.maxLayer === 3 ? LAYER3_REST_Y + 0.04 : LAYER2_REST_Y + 0.04;
        return (
          <Line
            key={`proj-${idx}`}
            points={[
              [a.x, 0.01, a.z],
              [a.x, topY, a.z],
            ]}
            color="#009944"
            lineWidth={1}
            dashed
            dashSize={0.09}
            gapSize={0.07}
            transparent
            opacity={0.42}
          />
        );
      })}
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   ENSAMBLAJE PRINCIPAL CONTROLADO POR PROGRESS (0 = Exploded, 1 = Assembled)
   ═══════════════════════════════════════════════════════════════════════ */
function ExplodedDieAssembly({
  targetProgress,
  exportRootRef,
}: {
  targetProgress: React.MutableRefObject<number>;
  exportRootRef: React.MutableRefObject<THREE.Group | null>;
}) {
  const layer2Ref = useRef<THREE.Group>(null!);
  const layer3Ref = useRef<THREE.Group>(null!);

  const smoothProgress = useRef(0);
  const layer2Y = useRef(LAYER2_REST_Y);
  const layer3Y = useRef(LAYER3_REST_Y);

  useFrame(() => {
    // Interpolación suave hacia el targetProgress (scroll o botón Play/Ensamblar)
    smoothProgress.current += (targetProgress.current - smoothProgress.current) * 0.085;
    const p = THREE.MathUtils.clamp(smoothProgress.current, 0, 1);

    // Fase 1 (0 -> 0.5): Capa 2 (Flejes) baja y encaja en la madera (Y = 0.008)
    const p2 = easeInOutCubic(THREE.MathUtils.clamp(p * 2, 0, 1));
    // Fase 2 (0.5 -> 1.0): Capa 3 (Gomas) baja y cubre zonas elásticas (Y = 0.012)
    const p3 = easeInOutCubic(THREE.MathUtils.clamp((p - 0.5) * 2, 0, 1));

    const y2 = THREE.MathUtils.lerp(LAYER2_REST_Y, 0.006, p2);
    const y3 = THREE.MathUtils.lerp(LAYER3_REST_Y, 0.012, p3);

    layer2Y.current = y2;
    layer3Y.current = y3;

    if (layer2Ref.current) {
      layer2Ref.current.position.y = y2;
    }
    if (layer3Ref.current) {
      layer3Ref.current.position.y = y3;
    }
  });

  return (
    <group ref={exportRootRef} name="Troquel_Plano_Exploded_Assembly" position={[0, -0.45, 0]}>
      {/* Capa 1: Base fija en Z = 0 */}
      <WoodBoardLayer />

      {/* Capa 2: Flejes y cuchillas (flota en +150 u y desciende a 0) */}
      <group ref={layer2Ref} position={[0, LAYER2_REST_Y, 0]}>
        <SteelRulesLayer />
      </group>

      {/* Capa 3: Gomas y cauchos (flota en +300 u y desciende a 0) */}
      <group ref={layer3Ref} position={[0, LAYER3_REST_Y, 0]}>
        <EjectionRubbersLayer />
      </group>

      {/* Líneas axiales de alineación */}
      <AxialProjectionLines layer2Y={layer2Y} layer3Y={layer3Y} />
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   EXPORTED SCENE COMPONENT + GLB EXPORTER
   ═══════════════════════════════════════════════════════════════════════ */
interface TroquelSceneProps {
  progress: number;
  exportTrigger?: number;
}

export default function TroquelScene({
  progress,
  exportTrigger = 0,
}: TroquelSceneProps) {
  const progressRef = useRef(progress);
  const exportRootRef = useRef<THREE.Group | null>(null);
  const lastExportTrigger = useRef(exportTrigger);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (exportTrigger <= lastExportTrigger.current) return;
    lastExportTrigger.current = exportTrigger;
    if (!exportRootRef.current) return;

    const exporter = new GLTFExporter();
    exporter.parse(
      exportRootRef.current,
      (result) => {
        const blob =
          result instanceof ArrayBuffer
            ? new Blob([result], { type: "model/gltf-binary" })
            : new Blob([JSON.stringify(result)], { type: "model/gltf+json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download =
          result instanceof ArrayBuffer
            ? "troquel-cube-3d.glb"
            : "troquel-cube-3d.gltf";
        a.click();
        URL.revokeObjectURL(url);
      },
      (err) => {
        console.error("Error exporting glTF:", err);
      },
      { binary: true }
    );
  }, [exportTrigger]);

  return (
    <Canvas
      camera={{ position: [4.8, 4.35, 5.5], fov: 35 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      style={{ background: "transparent", width: "100%", height: "100%" }}
      shadows
    >
      {/* Iluminación de estudio neutra con sombras suaves entre capas */}
      <ambientLight intensity={0.52} />
      <directionalLight
        position={[4.5, 9.5, 5.5]}
        intensity={2.1}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-5, 4, -4]} intensity={0.75} color="#eef4ff" />
      <pointLight position={[0, 3, -5]} intensity={0.45} color="#ffffff" />

      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={0.65} />
        <ExplodedDieAssembly
          targetProgress={progressRef}
          exportRootRef={exportRootRef}
        />
        <ContactShadows
          position={[0, -0.63, 0]}
          opacity={0.28}
          scale={11}
          blur={2.2}
          far={4.5}
          color="#0B2B1C"
        />
      </Suspense>

      {/* Vista 3/4 isométrica con órbita suave limitada, zoom y paneo */}
      <OrbitControls
        target={[0, 0.55, 0]}
        enableDamping
        dampingFactor={0.07}
        enablePan
        enableZoom
        minDistance={4.8}
        maxDistance={12}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.25}
        minAzimuthAngle={-Math.PI / 2.2}
        maxAzimuthAngle={Math.PI / 2.2}
      />
    </Canvas>
  );
}
