import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// 3D Scene Components
function Scene() {
  const groupRef = useRef();
  
  useFrame((state) => {
    // scroll rotation
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.body.scrollHeight - window.innerHeight;
    const scroll = scrollHeight > 0 ? scrollY / scrollHeight : 0;
    
    // Parallax mouse effect + scroll rotation
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (state.mouse.x * Math.PI) / 10 + scroll * Math.PI * 2, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, (state.mouse.y * Math.PI) / 10, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {/* WhatsApp Sphere */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2} position={[-3.5, 2, -2]}>
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshTransmissionMaterial 
            backside thickness={0.5} roughness={0.1} transmission={1} ior={1.5} chromaticAberration={0.05} color="#4ade80"
          />
          <pointLight color="#22c55e" intensity={5} distance={5} />
        </mesh>
      </Float>

      {/* Facebook Box */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5} position={[3.5, -2, -1]}>
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <MeshTransmissionMaterial 
            backside thickness={0.5} roughness={0.1} transmission={1} ior={1.5} chromaticAberration={0.1} color="#60a5fa"
          />
          <pointLight color="#2563eb" intensity={4} distance={6} />
        </mesh>
      </Float>

      {/* Instagram Torus */}
      <Float speed={2.5} rotationIntensity={3} floatIntensity={2.5} position={[0, 3.5, -4]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.2, 0.4, 64, 64]} />
          <MeshTransmissionMaterial 
            backside thickness={0.2} roughness={0.1} transmission={1} ior={1.5} chromaticAberration={0.2} color="#f472b6"
          />
          <pointLight color="#ec4899" intensity={4} distance={5} />
        </mesh>
      </Float>

      {/* Center AI Bot Core */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1} position={[0, -1, 1]}>
        <mesh>
          <octahedronGeometry args={[1.2, 0]} />
          <MeshTransmissionMaterial 
            backside thickness={1} roughness={0} transmission={1} ior={2} chromaticAberration={1} color="#c084fc"
          />
          <pointLight color="#a855f7" intensity={8} distance={10} />
        </mesh>
      </Float>
    </group>
  );
}

export default function GlobalImmersiveBackground() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
        {/* Only attach background if user doesn't have an overlay background, but we want an immersive space */}
        <color attach="background" args={['#050A10']} />
        <ambientLight intensity={0.5} />
        <Environment preset="city" />
        <Scene />
        <ContactShadows position={[0, -3.5, 0]} opacity={0.6} scale={20} blur={2} far={4.5} />
      </Canvas>
    </div>
  );
}
