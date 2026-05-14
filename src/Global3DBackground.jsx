import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Html } from '@react-three/drei';
import { MessageCircle, CheckCircle, CalendarCheck, Send, Zap, Bot } from 'lucide-react';

const FloatingIcon = ({ position, speed, color, bg, icon: Icon, delay = 0, size = 1 }) => {
  const ref = useRef();
  useFrame((state, delta) => {
    if(ref.current) {
      // Bobbing motion
      ref.current.position.y += Math.sin((state.clock.elapsedTime + delay) * speed) * delta * 0.4;
      // Gentle continuous rotation
      ref.current.rotation.y += delta * 0.15;
      ref.current.rotation.x += delta * 0.1;
    }
  });
  return (
    <group position={position} ref={ref}>
       <RoundedBox args={[size, size, size * 0.3]} radius={size * 0.15}>
          <meshStandardMaterial color={bg} roughness={0.2} metalness={0.4} />
       </RoundedBox>
       {/* Small transform offset so icon sits on face */}
       <Html transform position={[0, 0, (size * 0.15) + 0.01]} scale={0.15} style={{ pointerEvents: 'none' }}>
          <div style={{ color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <Icon size={size * 50} strokeWidth={2.5} color={color}/>
          </div>
       </Html>
    </group>
  );
};

export default function Global3DBackground() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none', opacity: 0.6 }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
        <ambientLight intensity={1.5} color="#ffffff" />
        <spotLight position={[-10, 10, 10]} intensity={50} color="#4ade80" />
        <spotLight position={[10, -10, 10]} intensity={30} color="#22c55e" />
        
        {/* Layer 1: Foreground fast floaters */}
        <FloatingIcon position={[-8, 4, 2]} speed={1.5} bg="#22c55e" color="#ffffff" icon={MessageCircle} delay={0} size={1.2} />
        <FloatingIcon position={[7, -3, 0]} speed={1.2} bg="#111111" color="#22c55e" icon={Bot} delay={1} size={1.5} />
        
        {/* Layer 2: Midground slow floaters */}
        <FloatingIcon position={[-6, -5, -3]} speed={0.8} bg="#111111" color="#ffffff" icon={CheckCircle} delay={2} size={0.8} />
        <FloatingIcon position={[8, 5, -2]} speed={0.9} bg="#111111" color="#22c55e" icon={CalendarCheck} delay={3} size={1.0} />
        
        {/* Layer 3: Background tiny floaters */}
        <FloatingIcon position={[-3, 6, -6]} speed={0.5} bg="#22c55e" color="#ffffff" icon={Zap} delay={4} size={0.6} />
        <FloatingIcon position={[3, -6, -5]} speed={0.6} bg="#111111" color="#ffffff" icon={Send} delay={5} size={0.7} />
      </Canvas>
    </div>
  );
}
