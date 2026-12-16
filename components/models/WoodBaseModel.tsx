"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

/* ── Procedural wood grain texture ── */
function makeWoodTexture(dark = false): THREE.CanvasTexture {
  const w = 512, h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Base color
  ctx.fillStyle = dark ? "#8a6030" : "#c8a46a";
  ctx.fillRect(0, 0, w, h);

  // Grain lines — slightly wavy horizontals
  for (let i = 0; i < 60; i++) {
    const y = (i / 59) * h;
    const alpha = 0.04 + Math.random() * 0.12;
    const dark2 = Math.random() > 0.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 18) {
      ctx.lineTo(x, y + Math.sin(x * 0.035 + i) * 2.5);
    }
    ctx.strokeStyle = `rgba(${dark2 ? "60,30,5" : "200,160,80"},${alpha})`;
    ctx.lineWidth = 0.5 + Math.random() * 1.5;
    ctx.stroke();
  }

  // Knot suggestion
  const kx = w * 0.35, ky = h * 0.6;
  const grad = ctx.createRadialGradient(kx, ky, 2, kx, ky, 28);
  grad.addColorStop(0, "rgba(80,40,10,0.20)");
  grad.addColorStop(1, "rgba(80,40,10,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

/* ── Die board base (birch plywood with laser slots) ── */
function DieBoard() {
  const { boardGeo, slotGeos } = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.8, -2.0);
    shape.lineTo( 2.8, -2.0);
    shape.lineTo( 2.8,  2.0);
    shape.lineTo(-2.8,  2.0);
    shape.closePath();

    // Laser-cut slots (similar to TroquelScene)
    const slots = [
      { x: -2.0,  y:  1.0, w: 0.055, h: 0.90 },
      { x: -1.30, y:  0.9, w: 0.055, h: 0.80 },
      { x:  0.05, y:  1.2, w: 1.60,  h: 0.055 },
      { x:  0.90, y: -0.5, w: 0.055, h: 1.10 },
      { x: -0.50, y: -1.3, w: 2.00,  h: 0.055 },
      { x:  1.70, y:  0.3, w: 0.055, h: 0.75 },
      { x: -1.90, y: -0.4, w: 0.055, h: 0.70 },
      { x:  0.60, y: -0.7, w: 0.055, h: 0.58 },
      { x: -0.85, y:  0.6, w: 0.95,  h: 0.055 },
      { x:  1.10, y:  0.8, w: 0.055, h: 0.50 },
      { x: -1.55, y: -0.9, w: 0.80,  h: 0.055 },
    ];

    slots.forEach((s) => {
      const hole = new THREE.Path();
      hole.moveTo(s.x - s.w / 2, s.y - s.h / 2);
      hole.lineTo(s.x + s.w / 2, s.y - s.h / 2);
      hole.lineTo(s.x + s.w / 2, s.y + s.h / 2);
      hole.lineTo(s.x - s.w / 2, s.y + s.h / 2);
      hole.closePath();
      shape.holes.push(hole);
    });

    const boardGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.20,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.004,
      bevelSegments: 3,
    });

    // Slot interior geometry (for green glow)
    const slotGeos = slots.map((s) => new THREE.BoxGeometry(s.w, s.h, 0.22));

    return { boardGeo, slotGeos, slots };
  }, []);

  const woodTex = useMemo(() => (typeof window !== "undefined" ? makeWoodTexture(false) : null), []);
  const darkTex = useMemo(() => (typeof window !== "undefined" ? makeWoodTexture(true)  : null), []);

  const woodMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c8a46a",
        roughness: 0.68,
        metalness: 0.01,
        envMapIntensity: 0.75,
        map: woodTex,
      }),
    [woodTex]
  );

  const slotMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1a0e05",
        roughness: 0.95,
        metalness: 0.0,
        map: darkTex,
      }),
    [darkTex]
  );

  // Plywood edge layers (visible on sides)
  const layerCount = 7;
  const layerColors = ["#c8a46a", "#a07840", "#c8a46a", "#9a7040", "#c8a46a", "#a07840", "#c8a46a"];

  const slots = useMemo(() => [
    { x: -2.0,  y:  1.0, w: 0.055, h: 0.90 },
    { x: -1.30, y:  0.9, w: 0.055, h: 0.80 },
    { x:  0.05, y:  1.2, w: 1.60,  h: 0.055 },
    { x:  0.90, y: -0.5, w: 0.055, h: 1.10 },
    { x: -0.50, y: -1.3, w: 2.00,  h: 0.055 },
    { x:  1.70, y:  0.3, w: 0.055, h: 0.75 },
    { x: -1.90, y: -0.4, w: 0.055, h: 0.70 },
    { x:  0.60, y: -0.7, w: 0.055, h: 0.58 },
    { x: -0.85, y:  0.6, w: 0.95,  h: 0.055 },
    { x:  1.10, y:  0.8, w: 0.055, h: 0.50 },
    { x: -1.55, y: -0.9, w: 0.80,  h: 0.055 },
  ], []);

  return (
    <group>
      {/* Main board */}
      <mesh geometry={boardGeo} material={woodMat} castShadow receiveShadow />

      {/* Plywood edge stripes visible on bottom edge */}
      {Array.from({ length: layerCount }).map((_, i) => (
        <mesh key={`layer-${i}`} position={[0, -2.0, 0.20 / layerCount * i + 0.20 / layerCount / 2 - 0.10]}>
          <boxGeometry args={[5.6, 0.003, 0.20 / layerCount]} />
          <meshStandardMaterial color={layerColors[i]} roughness={0.75} metalness={0} opacity={0.9} transparent />
        </mesh>
      ))}

      {/* Slot interiors */}
      {slots.map((s, i) => (
        <mesh key={`slot-${i}`} position={[s.x, s.y, 0.10]} geometry={slotGeos[i]} material={slotMat} />
      ))}

      {/* Laser glow along slot edges */}
      {slots.map((s, i) => (
        <mesh key={`glow-${i}`} position={[s.x, s.y, 0.20]}>
          <boxGeometry args={[s.w + 0.005, s.h + 0.005, 0.002]} />
          <meshStandardMaterial
            color="#009944"
            emissive="#0A873E"
            emissiveIntensity={0.85}
            roughness={0.5}
            metalness={0}
            opacity={0.55}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── Animated scene ── */
function Scene() {
  const groupRef = useRef<THREE.Group>(null!);
  const t = useRef(0);

  useFrame((_, delta) => {
    t.current += delta;
    if (groupRef.current) {
      // Slower, more "heavy" industrial rotation
      groupRef.current.rotation.y = t.current * 0.28;
      groupRef.current.rotation.x = Math.sin(t.current * 0.18) * 0.14;
      groupRef.current.position.y = Math.sin(t.current * 0.38) * 0.04;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <DieBoard />
    </group>
  );
}

export default function WoodBaseModel() {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 7.5], fov: 38 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      style={{ background: "transparent", width: "100%", height: "100%" }}
      shadows
    >
      <ambientLight intensity={0.35} />
      {/* Warm wood key light */}
      <directionalLight
        position={[4, 8, 5]}
        intensity={2.5}
        color="#fffaf0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0008}
      />
      {/* Cool blue fill from left */}
      <pointLight position={[-5, 3, 4]} intensity={0.75} color="#e8f2ff" />
      {/* Warm bounce from below */}
      <pointLight position={[2, -4, 3]} intensity={0.45} color="#C49A6C" />
      {/* Rim light — cold edge */}
      <pointLight position={[0, 5, -6]} intensity={0.55} color="#d0dcf4" />
      {/* Slot glow light */}
      <pointLight position={[0, 0, 1]} intensity={0.2} color="#009944" />

      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={0.85} />
        <Scene />
      </Suspense>
    </Canvas>
  );
}
