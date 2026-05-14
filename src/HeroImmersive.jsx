import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Bot, PlayCircle, ArrowRight } from 'lucide-react';
import './HeroImmersive.css';

// SVG components
const Instagram = (props) => (
  <svg {...props} width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Facebook = (props) => (
  <svg {...props} width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const WhatsApp = (props) => (
  <svg {...props} width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
)

// 3D Scene Components
function Scene() {
  const groupRef = useRef();
  
  useFrame((state) => {
    // We can use standard window.scrollY mapped to rotation
    const scroll = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    
    // Parallax mouse effect + scroll rotation
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (state.mouse.x * Math.PI) / 10 + scroll * Math.PI * 2, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, (state.mouse.y * Math.PI) / 10, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {/* WhatsApp Sphere */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2} position={[-2.5, 1.5, -2]}>
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshTransmissionMaterial 
            backside thickness={0.5} roughness={0.1} transmission={1} ior={1.5} chromaticAberration={0.05} color="#4ade80"
          />
          <pointLight color="#22c55e" intensity={5} distance={5} />
        </mesh>
      </Float>

      {/* Facebook Box */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5} position={[2.5, -1.5, -1]}>
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <MeshTransmissionMaterial 
            backside thickness={0.5} roughness={0.1} transmission={1} ior={1.5} chromaticAberration={0.1} color="#60a5fa"
          />
          <pointLight color="#2563eb" intensity={4} distance={6} />
        </mesh>
      </Float>

      {/* Instagram Torus */}
      <Float speed={2.5} rotationIntensity={3} floatIntensity={2.5} position={[0, 2.5, -3]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.2, 0.4, 64, 64]} />
          <MeshTransmissionMaterial 
            backside thickness={0.2} roughness={0.1} transmission={1} ior={1.5} chromaticAberration={0.2} color="#f472b6"
          />
          <pointLight color="#ec4899" intensity={4} distance={5} />
        </mesh>
      </Float>

      {/* Center AI Bot Core */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1} position={[0, -0.5, 1]}>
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

export default function HeroImmersive() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // UI Overlays mapped to scroll
  const h1Opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const h1Y = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  
  const midOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
  const finalOpacity = useTransform(scrollYProgress, [0.8, 0.9], [0, 1]);

  return (
    <div ref={containerRef} style={{ height: '400vh', position: 'relative', width: '100%', background: '#0B0F1A' }}>
      
      {/* FIXED 3D CANVAS BACKGROUND */}
      <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', zIndex: 1 }}>
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
          <color attach="background" args={['#0B0F1A']} />
          <ambientLight intensity={0.5} />
          <Environment preset="city" />
          <Scene />
          <ContactShadows position={[0, -3.5, 0]} opacity={0.6} scale={20} blur={2} far={4.5} />
        </Canvas>
      </div>

      {/* HTML OVERLAYS (Z-INDEX > 1) */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 2, pointerEvents: 'none', display: 'flex', alignItems: 'center' }}>
        
        {/* STAGE 1: INTRO */}
        <motion.div style={{ opacity: h1Opacity, y: h1Y, position: 'absolute', left: '10%', maxWidth: '600px', pointerEvents: 'auto' }}>
          <div className="hero-label">WEBGL SOCIAL AUTOMATION</div>
          <h1 className="hero-heading" style={{ fontSize: '3.5rem', marginBottom: '10px' }}>
            Next-Gen <span style={{ color: '#c084fc' }}>Growth</span> <br/> Engine.
          </h1>
          <p className="hero-subtext">
            Interact with the 3D scene. Move your mouse to explore the omnichannel platforms powered by AI.
          </p>
          <div className="hero-actions">
            <button className="btn-premium-solid">Start Free <ArrowRight size={18}/></button>
            <button className="btn-premium-ghost"><PlayCircle size={18}/> Watch Demo</button>
          </div>
        </motion.div>

        {/* STAGE 2: PLATFORMS */}
        <motion.div style={{ opacity: midOpacity, position: 'absolute', right: '10%', textAlign: 'right', pointerEvents: 'auto' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#fff', fontWeight: 800 }}>Seamless Integration</h2>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'flex-end', marginTop: '20px' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '16px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', transition: 'all 0.3s' }}>
              <WhatsApp size={40} color="#4ade80" />
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '16px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', transition: 'all 0.3s' }}>
              <Facebook size={40} color="#60a5fa" />
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '16px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', transition: 'all 0.3s' }}>
              <Instagram size={40} color="#f472b6" />
            </div>
          </div>
        </motion.div>

        {/* STAGE 3: CONVERGENCE */}
        <motion.div style={{ opacity: finalOpacity, position: 'absolute', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', pointerEvents: 'auto', width: '100%', maxWidth: '600px' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.1)', border: '1px solid rgba(124, 58, 237, 0.3)', padding: '40px', borderRadius: '24px', backdropFilter: 'blur(20px)' }}>
             <Bot size={60} color="#c084fc" style={{ margin: '0 auto 20px' }}/>
             <h2 style={{ fontSize: '3rem', color: '#fff', fontWeight: 800, marginBottom: '10px' }}>One Core AI</h2>
             <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>All platforms connected through a single neural hub. Scroll back up to explore again.</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
