"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

/* ── Blade tip geometry: prism (V-shaped cutting edge) ── */
function BladeTip({ length }: { length: number }) {
  const geo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(length, 0);
    shape.lineTo(length, 0.008);
    shape.lineTo(0, 0.008);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.004,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 4,
    });
  }, [length]);

  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f0f4ff",
        metalness: 1.0,
        roughness: 0.02,
        clearcoat: 1.0,
        clearcoatRoughness: 0.01,
        envMapIntensity: 4.0,
        reflectivity: 1.0,
      }),
    []
  );

  return <mesh geometry={geo} material={mat} />;
}

/* ── Main rule body ── */
function RuleBody({ length, height, thickness }: { length: number; height: number; thickness: number }) {
  const geo = useMemo(
    () => new THREE.BoxGeometry(length, height, thickness),
    [length, height, thickness]
  );

  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#d0d4dc",
        metalness: 0.96,
        roughness: 0.06,
        clearcoat: 0.85,
        clearcoatRoughness: 0.04,
        envMapIntensity: 3.5,
        reflectivity: 0.9,
      }),
    []
  );

  return <mesh geometry={geo} material={mat} castShadow />;
}

/* ── Serration teeth along the top edge ── */
function Serrations({ length, count = 32 }: { length: number; count?: number }) {
  const toothGeo = useMemo(() => new THREE.CylinderGeometry(0.006, 0.010, 0.022, 4), []);
  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#e8ecf8",
        metalness: 0.98,
        roughness: 0.03,
        clearcoat: 1.0,
        envMapIntensity: 4.5,
      }),
    []
  );

  const teeth = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const x = -length / 2 + (i / (count - 1)) * length;
      return x;
    });
  }, [length, count]);

  return (
    <group position={[0, 0.115, 0]}>
      {teeth.map((x, i) => (
        <mesh key={i} position={[x, 0, 0]} geometry={toothGeo} material={mat} />
      ))}
    </group>
  );
}

/* ── Birch wood mounting block behind the rule ── */
function WoodMount() {
  const geo = useMemo(() => new THREE.BoxGeometry(2.2, 0.28, 0.18), []);
  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c4a06a",
        roughness: 0.72,
        metalness: 0.0,
        envMapIntensity: 0.6,
      }),
    []
  );

  // Procedural grain lines
  const grainGeo = useMemo(() => new THREE.BoxGeometry(2.2, 0.001, 0.18), []);
  const grainMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#8a6030",
        roughness: 1.0,
        metalness: 0,
        opacity: 0.18,
        transparent: true,
      }),
    []
  );

  return (
    <group position={[0, -0.16, 0]}>
      <mesh geometry={geo} material={mat} castShadow receiveShadow />
      {[-0.08, -0.03, 0.02, 0.06, 0.11].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} geometry={grainGeo} material={grainMat} />
      ))}
      {/* Laser slot where rule sits */}
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[2.2, 0.012, 0.065]} />
        <meshStandardMaterial color="#2a1a06" roughness={0.95} metalness={0} />
      </mesh>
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
      groupRef.current.rotation.y = t.current * 0.38;
      groupRef.current.rotation.x = Math.sin(t.current * 0.28) * 0.12;
      groupRef.current.position.y = Math.sin(t.current * 0.5) * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main rule body */}
      <RuleBody length={2.2} height={0.22} thickness={0.048} />

      {/* Blade edge — bright white cutting edge top */}
      <group position={[0, 0.104, 0]}>
        <BladeTip length={2.2} />
      </group>

      {/* Serration teeth */}
      <Serrations length={2.1} count={40} />

      {/* Wood mount below */}
      <WoodMount />
    </group>
  );
}

export default function SteelRuleModel() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 4.5], fov: 38 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      style={{ background: "transparent", width: "100%", height: "100%" }}
      shadows
    >
      {/* Studio lighting rig — calibrated for light surface */}
      <ambientLight intensity={0.38} />
      <directionalLight
        position={[3, 6, 4]}
        intensity={2.8}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.001}
      />
      {/* Cool fill from left */}
      <pointLight position={[-4, 2, 3]} intensity={0.9} color="#e2eeff" />
      {/* Metallic rim from back */}
      <pointLight position={[0, 4, -5]} intensity={1.0} color="#cfe0ff" />
      {/* Warm bounce below */}
      <pointLight position={[0, -3, 2]} intensity={0.35} color="#C49A6C" />

      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={1.15} />
        <Scene />
      </Suspense>
    </Canvas>
  );
}
