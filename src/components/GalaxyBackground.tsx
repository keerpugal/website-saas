import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ParticleField({ count = 3000 }) {
  const points = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    // Apt colors for the website
    const colorA = new THREE.Color('#7000FF'); // Purple
    const colorB = new THREE.Color('#D946EF'); // Magenta
    
    for (let i = 0; i < count; i++) {
      // User's specific spiral math
      const radius = Math.random() * 6.5;
      const angle = radius * 2.5; // Slightly tightened for more "spiral" effect

      const x = Math.cos(angle) * radius;
      const y = (Math.random() - 0.5) * 0.6;
      const z = Math.sin(angle) * radius;
      
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      
      // Color based on distance from center for a glow effect
      const distance = radius / 6.5;
      const mixedColor = colorA.clone().lerp(colorB, distance);
      
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }
    return { positions, colors };
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      // Smooth rotation from user's animation logic
      points.current.rotation.y += 0.0015;
      // Subtle float
      points.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function GalaxyBackground() {
  return (
    <div className="absolute inset-0 -z-10 bg-[#050505]">
      <Canvas 
        camera={{ position: [0, 2, 10], fov: 60 }}
        gl={{ antialias: true }}
      >
        <ParticleField />
        <fog attach="fog" args={['#050505', 5, 20]} />
      </Canvas>
      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/40 to-[#050505]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(133,43,136,0.1),transparent_70%)]" />
    </div>
  );
}
