import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useScroll, useTransform } from 'motion/react';

function ParticleCloud() {
  const ref = useRef<THREE.Points>(null);
  const { scrollYProgress } = useScroll();
  
  // Transform scroll position to rotation
  const rotationY = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 2]);
  const rotationX = useTransform(scrollYProgress, [0, 1], [0, Math.PI]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 1]);

  const count = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      // Natural rotation
      ref.current.rotation.y += delta * 0.1;
      ref.current.rotation.x += delta * 0.05;
      
      // Mouse interaction (tilting)
      const targetRotationX = (state.mouse.y * 0.5) + rotationX.get();
      const targetRotationY = (state.mouse.x * 0.5) + rotationY.get();
      
      ref.current.rotation.x += (targetRotationX - ref.current.rotation.x) * 0.1;
      ref.current.rotation.y += (targetRotationY - ref.current.rotation.y) * 0.1;
      
      const s = scale.get();
      ref.current.scale.set(s, s, s);
    }
  });

  return (
    <group scale={1.2}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#8B5CF6"
          size={0.06}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

function CursorParticles() {
  const ref = useRef<THREE.Points>(null);
  const count = 40;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      // Follow mouse in world coordinates
      const vector = new THREE.Vector3(state.mouse.x * 10, state.mouse.y * 5, 5);
      ref.current.position.lerp(vector, 0.1);
      ref.current.rotation.z += 0.01;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#A855F7"
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
}

function StarField() {
  const count = 1000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return pos;
  }, []);

  return (
    <Points positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.3}
      />
    </Points>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-bg">
      <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
        <color attach="background" args={['#030014']} />
        <fog attach="fog" args={['#030014', 10, 30]} />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#D946EF" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#A855F7" />
        
        <StarField />
        <ParticleCloud />
        <CursorParticles />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh position={[5, 2, -5]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial 
              color="#7000FF" 
              emissive="#7000FF" 
              emissiveIntensity={0.5} 
              roughness={0} 
              metalness={1}
            />
          </mesh>
        </Float>

        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
          <mesh position={[-6, -3, -8]}>
            <torusKnotGeometry args={[0.8, 0.3, 128, 16]} />
            <meshStandardMaterial 
              color="#E89D2B" 
              emissive="#E89D2B" 
              emissiveIntensity={0.5} 
              roughness={0} 
              metalness={1}
            />
          </mesh>
        </Float>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/20 to-bg pointer-events-none" />
    </div>
  );
}
