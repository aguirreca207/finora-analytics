"use client";

import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

function Orb() {
  return (
    <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.8}>
      <Sphere args={[1.2, 64, 64]}>
        <MeshDistortMaterial
          color="#43B8BA"
          distort={0.26}
          speed={1.35}
          roughness={0.24}
          metalness={0.58}
        />
      </Sphere>
    </Float>
  );
}

export function OrbScene() {
  return (
    <div className="absolute inset-0 -z-10 opacity-60">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.75} />
        <pointLight position={[3, 2, 4]} intensity={34} color="#EB6E25" />
        <pointLight position={[-3, -2, 2]} intensity={20} color="#43B8BA" />
        <Orb />
      </Canvas>
    </div>
  );
}
