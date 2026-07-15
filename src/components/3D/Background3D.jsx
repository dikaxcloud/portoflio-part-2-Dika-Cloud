import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

const FloatingSphere = () => {
  const meshRef = useRef();
  const color = new THREE.Color();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(time * 0.2) * 0.3;
      meshRef.current.rotation.y = Math.sin(time * 0.3) * 0.3;
      
      const hue = (time * 0.05) % 1;
      color.setHSL(hue, 0.8, 0.5);
      meshRef.current.material.color = color;
    }
  });
  
  return (
    <Sphere ref={meshRef} args={[1.5, 64, 64]} position={[0, 0, 0]}>
      <meshStandardMaterial
        wireframe
        emissive="#00f2fe"
        emissiveIntensity={0.5}
        roughness={0.3}
        metalness={0.8}
      />
    </Sphere>
  );
};

const ParticleField = () => {
  const particlesCount = 2000;
  const positions = useMemo(() => {
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100 - 50;
    }
    return positions;
  }, []);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Optional: add rotation to particles
  });
  
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attachObject={['attributes', 'position']}
          count={particlesCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00f2fe"
        size={0.2}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export const Background3D = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -10 }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <FloatingSphere />
        <ParticleField />
        <Stars radius={100} depth={50} count={5000} factor={4} fade />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};