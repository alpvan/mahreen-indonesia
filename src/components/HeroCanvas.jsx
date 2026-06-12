import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/** Floating icosahedron with edge glow & inner distortion */
const GeoSphere = () => {
  const meshRef = useRef();
  const edgeRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.18;
    meshRef.current.rotation.y = t * 0.26;
    edgeRef.current.rotation.x = t * 0.18;
    edgeRef.current.rotation.y = t * 0.26;

    // Gentle breathing scale
    const s = 1 + Math.sin(t * 0.8) * 0.04;
    meshRef.current.scale.setScalar(s);
    edgeRef.current.scale.setScalar(s * 1.001);
  });

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.6, 3), []);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);

  return (
    <group>
      {/* Solid transparent fill – creates depth */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.04}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Wireframe edges – glowing white lines */}
      <lineSegments ref={edgeRef} geometry={edgeGeo}>
        <lineBasicMaterial color="#ffffff" linewidth={1} />
      </lineSegments>
    </group>
  );
};

/** Floating ring orbiting the sphere */
const Ring = () => {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.x = Math.PI / 3 + clock.getElapsedTime() * 0.1;
    ref.current.rotation.z = clock.getElapsedTime() * 0.15;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[2.5, 0.008, 4, 120]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
    </mesh>
  );
};

/** Outer orbit ring at a different tilt */
const Ring2 = () => {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.x = -Math.PI / 5;
    ref.current.rotation.z = clock.getElapsedTime() * -0.09;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[3.0, 0.005, 4, 120]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
    </mesh>
  );
};

/** Small floating sparks */
const Sparks = () => {
  const points = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 120; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const r = 2.2 + Math.random() * 1.2;
      arr.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      );
    }
    return new Float32Array(arr);
  }, []);

  const geoRef = useRef();
  useFrame(({ clock }) => {
    if (geoRef.current) {
      geoRef.current.parent.rotation.y = clock.getElapsedTime() * 0.07;
    }
  });

  return (
    <points ref={geoRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#ffffff" transparent opacity={0.6} />
    </points>
  );
};

const HeroCanvas = () => (
  <Canvas
    camera={{ position: [0, 0, 6], fov: 50 }}
    className="w-full h-full cursor-grab active:cursor-grabbing"
    gl={{ antialias: true, alpha: true }}
  >
    <ambientLight intensity={0.6} />
    <pointLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
    <pointLight position={[-5, -5, -5]} intensity={0.3} color="#aaaaff" />
    <GeoSphere />
    <Ring />
    <Ring2 />
    <Sparks />
    <OrbitControls
      enableZoom={false}
      autoRotate
      autoRotateSpeed={0.6}
      enablePan={false}
      maxPolarAngle={Math.PI}
      minPolarAngle={0}
    />
  </Canvas>
);

export default HeroCanvas;
