"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/* ── Procedural roughness texture for rubber surface ── */
function makeRubberTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  // Base dark red
  ctx.fillStyle = "#b01800";
  ctx.fillRect(0, 0, size, size);

  // Surface micro-noise
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = Math.random() * 2.5;
    const alpha = Math.random() * 0.18;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,0,0,${alpha})`;
    ctx.fill();
  }

  // Subtle mold lines
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(0, (i / 7) * size);
    ctx.lineTo(size, (i / 7) * size + (Math.random() - 0.5) * 12);
    ctx.strokeStyle = `rgba(0,0,0,0.06)`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/* ── Single rubber strip ── */
function RubberStrip({
  position,
  width,
  height,
  depth,
}: {
  position: [number, number, number];
  width: number;
  height: number;
  depth: number;
}) {
  const mat = useMemo(() => {
    const roughMap = typeof window !== "undefined" ? makeRubberTexture() : null;
    return new THREE.MeshPhysicalMaterial({
      color: "#c01800",
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.12,
      map: roughMap,
      roughnessMap: roughMap,
      clearcoat: 0.04,
      clearcoatRoughness: 0.9,
      // Slight translucency for rubber feel
      transmission: 0.012,
      thickness: 0.3,
    });
  }, []);

  return (
    <RoundedBox
      position={position}
      args={[width, height, depth]}
      radius={0.012}
      smoothness={4}
    >
      <primitive object={mat} attach="material" />
    </RoundedBox>
  );
}

/* ── Birch wood base plate ── */
function WoodPlate() {
  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c4a06a",
        roughness: 0.70,
        metalness: 0.0,
        envMapIntensity: 0.5,
      }),
    []
  );

  return (
    <group position={[0, -0.72, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.18, 0.9]} />
        <primitive object={mat} attach="material" />
      </mesh>
      {/* Grain lines */}
      {[-0.06, -0.02, 0.02, 0.06].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <boxGeometry args={[2.4, 0.001, 0.9]} />
          <meshStandardMaterial
            color="#7a5020"
            roughness={1}
            metalness={0}
            opacity={0.12}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── Main scene: L-shaped rubber + rectangular strip layout ── */
function Scene() {
  const groupRef = useRef<THREE.Group>(null!);
  const t = useRef(0);

  useFrame((_, delta) => {
    t.current += delta;
    if (groupRef.current) {
      groupRef.current.rotation.y = t.current * 0.32;
      groupRef.current.rotation.x = Math.sin(t.current * 0.22) * 0.10;
      groupRef.current.position.y = Math.sin(t.current * 0.45) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main rectangular expulsion rubber */}
      <RubberStrip position={[0,  0.28, 0]} width={1.8} height={0.22} depth={0.38} />
      {/* Side flanking rubbers */}
      <RubberStrip position={[-0.72, -0.10, 0]} width={0.38} height={0.62} depth={0.38} />
      <RubberStrip position={[ 0.72, -0.10, 0]} width={0.38} height={0.62} depth={0.38} />
      {/* Bottom cross strip */}
      <RubberStrip position={[0, -0.52, 0]} width={1.8} height={0.18} depth={0.38} />
      {/* Small detail strips between */}
      <RubberStrip position={[-0.25, -0.10, 0]} width={0.28} height={0.22} depth={0.38} />
      <RubberStrip position={[ 0.25, -0.10, 0]} width={0.28} height={0.22} depth={0.38} />

      <WoodPlate />
    </group>
  );
}

export default function RubberModel() {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 4.8], fov: 40 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      style={{ background: "transparent", width: "100%", height: "100%" }}
      shadows
    >
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={2.4}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.001}
      />
      {/* Warm side fill — makes red rubber clear on light background */}
      <pointLight position={[-3, 2, 3]} intensity={1.1} color="#ff9070" />
      {/* Cool rim back */}
      <pointLight position={[2, 3, -4]} intensity={0.75} color="#d8e8ff" />
      {/* Warm underlight */}
      <pointLight position={[0, -3, 2]} intensity={0.35} color="#C49A6C" />

      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={0.75} />
        <Scene />
      </Suspense>
    </Canvas>
  );
}
