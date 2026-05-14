import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const SilkRibbon = ({ color, position, offset, scale = 1, rotation = [0,0,0] }) => {
  const meshRef = useRef();
  
  const geometry = useMemo(() => {
    // Low-poly plane (50x8) runs perfectly smooth on CPU
    return new THREE.PlaneGeometry(40, 8, 50, 8);
  }, []);

  const initialPositions = useMemo(() => {
    return new Float32Array(geometry.attributes.position.array);
  }, [geometry]);

  useFrame((state) => {
    const time = state.clock.elapsedTime * 0.4 + offset;
    const positions = geometry.attributes.position.array;
    
    let i = 0;
    // Animate vertices 
    for (let y = 0; y <= 8; y++) {
      for (let x = 0; x <= 50; x++) {
        const pX = initialPositions[i];
        const pY = initialPositions[i + 1];
        
        const z = Math.sin(pX * 0.15 + time) * 3.0 
                + Math.sin(pX * 0.05 - time * 0.6) * 2.0
                + Math.cos(pY * 0.4 + pX * 0.1 + time) * 1.5;
                
        const yOffset = Math.sin(pX * 0.1 + time * 0.8) * 2.0;
                
        positions[i + 1] = pY + yOffset;
        positions[i + 2] = z;
        i += 3;
      }
    }
    
    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals(); 
    
    if (meshRef.current) {
      meshRef.current.rotation.y = rotation[1] + Math.sin(time * 0.1) * 0.05;
      meshRef.current.rotation.z = rotation[2] + Math.cos(time * 0.1) * 0.02;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={1} rotationIntensity={0.2} position={position}>
      <mesh ref={meshRef} geometry={geometry} scale={scale} rotation={rotation}>
        {/* CHANGED FROM MeshPhysicalMaterial TO MeshStandardMaterial for MASSIVE performance boost */}
        <meshStandardMaterial 
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          roughness={0.1}
          metalness={0.8}
          side={THREE.DoubleSide}
          transparent={true}
          opacity={0.65}
        />
      </mesh>
    </Float>
  );
};

export default function AutomationBackground() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none', background: '#010503' }}>
      <Canvas camera={{ position: [0, 0, 14], fov: 55 }} dpr={[1, 1.5]}>
        <fog attach="fog" args={['#010503', 10, 35]} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 10]} intensity={2} color="#ffffff" />
        <directionalLight position={[-10, -10, -10]} intensity={1} color="#10b981" />
        <spotLight position={[0, 0, 10]} intensity={3} color="#34d399" distance={20} angle={0.8} penumbra={1} />
        
        <Environment preset="city" />
        
        <SilkRibbon color="#10b981" position={[0, 0, -5]} offset={0} scale={1.2} rotation={[0, 0, 0.1]} />
        <SilkRibbon color="#34d399" position={[0, -3, -12]} offset={Math.PI} scale={1.5} rotation={[0.2, -0.1, -0.1]} />
        <SilkRibbon color="#059669" position={[0, 4, -18]} offset={Math.PI / 2} scale={1.8} rotation={[-0.1, 0.2, 0.05]} />
        
        <Sparkles count={150} scale={25} size={2} speed={0.3} opacity={0.2} color="#a7f3d0" />
      </Canvas>
      
      {/* Premium Vignette Overlay */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
        background: 'radial-gradient(circle at 50% 50%, transparent 10%, rgba(1, 5, 3, 0.85) 100%)',
        zIndex: 1, pointerEvents: 'none'
      }} />
    </div>
  );
}
