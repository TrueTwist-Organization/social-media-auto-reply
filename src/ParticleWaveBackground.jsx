import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleStreams = () => {
  const pointsRef = useRef();
  
  // Create 8 distinct streams of particles for a rich effect
  const numStreams = 8;
  const particlesPerStream = 600;
  const totalParticles = numStreams * particlesPerStream;
  
  const [positions, scales, colors, streamIndices, streamOffsets] = useMemo(() => {
    const pos = new Float32Array(totalParticles * 3);
    const scale = new Float32Array(totalParticles);
    const col = new Float32Array(totalParticles * 3);
    const indices = new Float32Array(totalParticles);
    const offsets = new Float32Array(totalParticles);
    
    let i = 0;
    // Base colors: mostly neon green with slight cyan/emerald variations
    const baseColors = ["#4ade80", "#22c55e", "#10b981", "#34d399", "#a7f3d0"];
    
    for (let s = 0; s < numStreams; s++) {
      const streamColor = new THREE.Color(baseColors[s % baseColors.length]);
      for (let p = 0; p < particlesPerStream; p++) {
        pos[i * 3] = 0;
        pos[i * 3 + 1] = 0;
        pos[i * 3 + 2] = 0;
        
        // Varing sizes for depth
        scale[i] = Math.random() * 2.0 + 0.5;
        
        // Add random intensity
        const particleColor = streamColor.clone().multiplyScalar(Math.random() * 0.5 + 0.5);
        col[i * 3] = particleColor.r;
        col[i * 3 + 1] = particleColor.g;
        col[i * 3 + 2] = particleColor.b;
        
        indices[i] = s;
        offsets[i] = Math.random() * Math.PI * 40; // Wide spread
        
        i++;
      }
    }
    return [pos, scale, col, indices, offsets];
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime * 0.6;
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    
    for (let i = 0; i < totalParticles; i++) {
      const s = streamIndices[i];
      const offset = streamOffsets[i];
      
      // Flow particles from left to right (or right to left based on math)
      // Modulo creates a loop. We map it to -20 to 20 on the X axis
      const t = (offset + time * 3) % (Math.PI * 40);
      const x = t - Math.PI * 20; 
      
      let y = 0;
      let z = 0;
      
      // Complex sine/cosine waves for sweeping curves
      if (s === 0) {
         y = Math.sin(x * 0.15 + time) * 4;
         z = Math.cos(x * 0.1) * 3;
      } else if (s === 1) {
         y = Math.cos(x * 0.2 - time * 0.8) * 3 + 2;
         z = Math.sin(x * 0.15) * 4 - 2;
      } else if (s === 2) {
         y = Math.sin(x * 0.1 + time * 1.2) * 5 - 2;
         z = Math.cos(x * 0.2) * 2 - 4;
      } else if (s === 3) {
         y = Math.cos(x * 0.25 + time * 0.5) * 3 - 4;
         z = Math.sin(x * 0.1) * 5 + 2;
      } else if (s === 4) {
         y = Math.sin(x * 0.3 - time * 1.5) * 2 + 4;
         z = Math.cos(x * 0.25) * 4 + 1;
      } else if (s === 5) {
         y = Math.cos(x * 0.12 + time) * 6;
         z = Math.sin(x * 0.08) * 6;
      } else if (s === 6) {
         y = Math.sin(x * 0.18 - time * 1.1) * 4 - 3;
         z = Math.cos(x * 0.12) * 5 - 3;
      } else {
         y = Math.cos(x * 0.22 + time * 0.9) * 5 + 1;
         z = Math.sin(x * 0.18) * 3 + 4;
      }
      
      // Add natural turbulence
      const noiseX = Math.sin(t * 5 + s) * 0.3;
      const noiseY = Math.cos(t * 4 - s) * 0.3;
      const noiseZ = Math.sin(t * 6) * 0.3;
      
      positionsAttr.setXYZ(i, (x * 0.8) + noiseX, y + noiseY, z + noiseZ);
    }
    
    positionsAttr.needsUpdate = true;
    
    // Smooth camera/scene rotation
    pointsRef.current.rotation.y = Math.sin(time * 0.1) * 0.1;
    pointsRef.current.rotation.x = Math.cos(time * 0.15) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={totalParticles} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={totalParticles} array={colors} itemSize={3} />
        <bufferAttribute attach="attributes-scale" count={totalParticles} array={scales} itemSize={1} />
      </bufferGeometry>
      {/* Custom Shader Material could be used for precise circular dots, but PointsMaterial works well with maps or just small sizes */}
      <pointsMaterial 
        size={0.12} 
        vertexColors={true} 
        transparent={true} 
        opacity={0.9} 
        blending={THREE.AdditiveBlending} 
        sizeAttenuation={true} 
        depthWrite={false}
      />
    </points>
  );
};

export default function ParticleWaveBackground() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none', background: '#010503' }}>
      <Canvas camera={{ position: [0, 0, 12], fov: 60 }}>
        <fog attach="fog" args={['#010503', 8, 25]} />
        <ParticleStreams />
      </Canvas>
    </div>
  );
}
