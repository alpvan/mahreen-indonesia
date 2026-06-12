import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Environment } from '@react-three/drei';

const AnimatedShape = ({ position, color, scale, speed }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * speed;
    meshRef.current.rotation.y = time * speed * 1.2;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh position={position} ref={meshRef} scale={scale}>
        <icosahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial 
          color={color} 
          wireframe={true} 
          emissive={color}
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
};

const Scene3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-50">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#aaaaaa" />
        
        <Stars radius={50} depth={50} count={2000} factor={3} saturation={0} fade speed={1} />

        <AnimatedShape position={[4, 2, 0]} color="#ffffff" scale={1.5} speed={0.2} />
        <AnimatedShape position={[-5, -2, -2]} color="#cccccc" scale={2} speed={0.15} />
        <AnimatedShape position={[3, -4, 1]} color="#888888" scale={1} speed={0.3} />
        <AnimatedShape position={[-3, 4, -1]} color="#aaaaaa" scale={0.8} speed={0.4} />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default Scene3D;
