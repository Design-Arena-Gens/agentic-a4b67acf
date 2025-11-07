"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PerspectiveCamera, Environment, Lightformer, Html } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

type FloatingShapeProps = {
  color: string;
  position: [number, number, number];
  args: [number, number];
  distort?: number;
  speed?: number;
  rotationSpeed?: number;
  opacity?: number;
};

function FloatingShape({
  color,
  position,
  args,
  distort = 0.35,
  speed = 1.4,
  rotationSpeed = 0.25,
  opacity = 1,
}: FloatingShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * rotationSpeed;
    meshRef.current.rotation.y += delta * rotationSpeed * 0.75;
  });

  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={1.5} position={position}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <icosahedronGeometry args={args} />
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={speed}
          roughness={0.25}
          metalness={0.25}
          transparent
          opacity={opacity}
        />
      </mesh>
    </Float>
  );
}

function Ribbon() {
  const curve = useMemo(() => {
    const points = [
      new THREE.Vector3(-3, -1, -2),
      new THREE.Vector3(-1.5, 0.4, 0),
      new THREE.Vector3(0, 0.8, 1.5),
      new THREE.Vector3(2.5, 0.2, 0),
      new THREE.Vector3(3.5, -0.6, -1.5),
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  const shape = useMemo(() => {
    const path = new THREE.Shape();
    const width = 0.35;
    path.moveTo(-width, 0);
    path.lineTo(width, 0);
    path.lineTo(width, 0.1);
    path.lineTo(-width, 0.1);
    path.closePath();
    return path;
  }, []);

  const ribbonMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#f472b6").lerp(new THREE.Color("#8b5cf6"), 0.35),
        roughness: 0.25,
        metalness: 0.55,
        transmission: 0.85,
        transparent: true,
        opacity: 0.55,
        thickness: 0.75,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      }),
    []
  );

  const extrudeSettings = useMemo(
    () => ({
      steps: 200,
      bevelEnabled: false,
      extrudePath: curve,
    }),
    [curve]
  );

  const geometry = useMemo(
    () => new THREE.ExtrudeGeometry(shape, extrudeSettings),
    [extrudeSettings, shape]
  );

  return <mesh geometry={geometry} material={ribbonMaterial} castShadow receiveShadow />;
}

function GlowPortal() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.1, 0]}>
        <ringGeometry args={[0.75, 2.5, 64]} />
        <meshBasicMaterial color="white" transparent opacity={0.05} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.1, 0]}>
        <circleGeometry args={[2.4, 64]} />
        <MeshDistortMaterial color="#312e81" distort={0.45} speed={1} opacity={0.5} transparent />
      </mesh>
    </group>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 6]} intensity={1.1} castShadow color="#f472b6" />
      <directionalLight position={[-6, 4, -4]} intensity={0.8} color="#60a5fa" />
      <Environment resolution={256}>
        <group rotation={[0, Math.PI / 2, 0]}>
          <Lightformer form="ring" intensity={3} rotation={[Math.PI / 2, 0, 0]} position={[0, 5, -10]} scale={[10, 10, 1]} />
          <Lightformer form="ring" intensity={4} rotation={[0, Math.PI / 2, 0]} position={[5, 2, 0]} scale={[5, 8, 1]} />
        </group>
      </Environment>
    </>
  );
}

function AuroraScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 1.5, 8]} fov={35} />
      <color attach="background" args={["#0f172a"]} />
      <SceneLights />
      <group>
        <FloatingShape color="#a855f7" args={[1.4, 1]} position={[0, 1.25, 0]} distort={0.4} speed={1.8} />
        <FloatingShape color="#60a5fa" args={[0.8, 2]} position={[-1.4, -0.1, 0.9]} speed={1.4} rotationSpeed={0.35} opacity={0.75} />
        <FloatingShape color="#f472b6" args={[1.1, 3]} position={[1.65, -0.2, -1.2]} speed={1.65} rotationSpeed={0.45} opacity={0.65} />
      </group>
      <Ribbon />
      <GlowPortal />
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.2, 0]} receiveShadow>
        <circleGeometry args={[8, 64]} />
        <meshStandardMaterial color="#0b1120" roughness={0.9} metalness={0.1} />
      </mesh>
      <Html position={[0, 2.6, 0]} transform>
        <div className="rounded-full bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.3em] text-white/80 backdrop-blur-md">
          Immersive Visual Stories
        </div>
      </Html>
    </>
  );
}

export function HeroCanvas() {
  return (
    <div className="relative min-h-[480px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-black/30 shadow-glow backdrop-blur-2xl">
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-brand-primary/30 to-brand-dark">
            <span className="animate-pulse text-sm uppercase tracking-[0.3em] text-white/60">Loading canvas</span>
          </div>
        }
      >
        <Canvas shadows dpr={[1, 2]} gl={{ antialias: true }}>
          <AuroraScene />
        </Canvas>
      </Suspense>
    </div>
  );
}

export default HeroCanvas;
