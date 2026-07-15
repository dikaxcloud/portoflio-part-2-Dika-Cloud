import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Float } from '@react-three/drei';
import * as THREE from 'three';

const FloatingTechIcon = ({ position, color, text, speed = 1 }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.position.y = Math.sin(time * speed) * 0.2;
    meshRef.current.rotation.y = time * 0.5;
  });
  
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
      position={position}
    >
      <Text3D
        ref={meshRef}
        font="/fonts/helvetiker_regular.typeface.json"
        size={0.5}
        height={0.1}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.02}
        bevelSegments={5}
      >
        {text}
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </Text3D>
    </Float>
  );
};

export const TechIcons3D = () => {
  const icons = [
    { text: 'React', position: [-3, 1, -2], color: '#61DAFB', speed: 1 },
    { text: 'Node', position: [3, 1.5, -2], color: '#339933', speed: 1.2 },
    { text: 'Python', position: [-2, -1, -3], color: '#3776AB', speed: 0.8 },
    { text: 'AI', position: [2, -0.5, -3], color: '#00f2fe', speed: 1.5 },
    { text: '3D', position: [0, 2, -2.5], color: '#b721ff', speed: 1.1 },
  ];
  
  return (
    <group>
      {icons.map((icon, index) => (
        <FloatingTechIcon key={index} {...icon} />
      ))}
    </group>
  );
};