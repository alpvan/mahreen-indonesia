import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const IcoWireframe = () => {
  const mesh  = useRef();
  const edges = useRef();
  const geo   = new THREE.IcosahedronGeometry(1.5, 2);
  const eGeo  = new THREE.EdgesGeometry(geo);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    [mesh.current, edges.current].forEach(r => {
      r.rotation.x = t * 0.13;
      r.rotation.y = t * 0.20;
      r.scale.setScalar(1 + Math.sin(t * 0.6) * 0.03);
    });
  });

  return (
    <group>
      <mesh ref={mesh} geometry={geo}>
        <meshStandardMaterial color="#fff" transparent opacity={0.04} roughness={0.1} metalness={1} />
      </mesh>
      <lineSegments ref={edges} geometry={eGeo}>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.75} />
      </lineSegments>
    </group>
  );
};

const OrbitRing = ({ radius, tilt, speed }) => {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.x = tilt;
    ref.current.rotation.z = clock.getElapsedTime() * speed;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.005, 4, 200]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
    </mesh>
  );
};

const StarField = () => {
  const pts = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < 220; i++) {
      const phi   = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const r     = 2.8 + Math.random() * 2;
      arr.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      );
    }
    return new Float32Array(arr);
  }, []);

  const ref = useRef();
  useFrame(({ clock }) => { ref.current.rotation.y = clock.getElapsedTime() * 0.035; });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pts, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#ffffff" transparent opacity={0.5} />
    </points>
  );
};

const HeroSection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.3 });
      gsap.from('.hero-line',    { y: 60, opacity: 0, duration: 1.0, stagger: 0.12, ease: 'power3.out', delay: 0.5 });
      gsap.from('.hero-desc',    { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.95 });
      gsap.from('.hero-cta',     { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 1.15 });

      if (window.innerWidth >= 768) {
        gsap.to(contentRef.current, {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-black overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.13] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '38px 38px',
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background: 'radial-gradient(ellipse 80% 80% at 65% 50%, transparent 30%, black 75%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background: 'linear-gradient(to right, black 0%, rgba(0,0,0,0.55) 45%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.75) 100%)',
        }}
      />

      <div
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        style={{ zIndex: 0 }}
      >
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          style={{ width: '100%', height: '100%' }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[4, 4, 4]}    intensity={1.2} color="#ffffff" />
          <pointLight position={[-4, -4, -4]} intensity={0.3} color="#8888ff" />
          <IcoWireframe />
          <OrbitRing radius={2.4} tilt={Math.PI / 3.5} speed={0.10} />
          <OrbitRing radius={3.0} tilt={-Math.PI / 5}  speed={-0.07} />
          <StarField />
          <OrbitControls
            enableZoom={false}
            autoRotate
            autoRotateSpeed={0.5}
            enablePan={false}
          />
        </Canvas>
      </div>

      <div
        ref={contentRef}
        className="relative flex flex-col justify-center min-h-screen pointer-events-none
                   px-5 sm:px-10 md:px-16 lg:px-24
                   pt-24 sm:pt-28 pb-16 sm:pb-20"
        style={{ zIndex: 2 }}
      >
        <div className="w-full max-w-[90vw] sm:max-w-xl lg:max-w-2xl">

          <div className="hero-eyebrow flex items-center gap-3 mb-6 sm:mb-7">
            <span className="block w-5 sm:w-6 h-px bg-white/30" />
            <span className="text-[9px] sm:text-[11px] tracking-[0.35em] text-white/40 uppercase font-mono leading-none">
              Mahreen Indonesia · Est. 2024
            </span>
          </div>

          <h1 className="font-sans font-black leading-[1.0] tracking-tight mb-6 sm:mb-7">
            <span className="hero-line block text-[clamp(2.8rem,8.5vw,7rem)] text-white">
              Wujudkan
            </span>
            <span className="hero-line block text-[clamp(2.8rem,8.5vw,7rem)] text-white/20 -mt-1">
              Visi.
            </span>
            <span
              className="hero-line block text-[clamp(1.6rem,4.5vw,4rem)] text-white mt-2 sm:mt-3 pl-3 sm:pl-5"
              style={{ borderLeft: '2px solid rgba(255,255,255,0.2)' }}
            >
              Ciptakan Mahakarya.
            </span>
          </h1>

          <p className="hero-desc text-xs sm:text-sm md:text-base lg:text-lg text-white/45 leading-relaxed max-w-[85vw] sm:max-w-sm md:max-w-md mb-7 sm:mb-9">
            Bersama Mahreen Indonesia, ubah batas imajinasi menjadi inovasi nyata.
            Kami hadir untuk membangkitkan talenta muda dan mendefinisikan ulang
            masa depan teknologi bangsa.
          </p>

          <div className="hero-cta flex flex-wrap gap-3 pointer-events-auto">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full
                         bg-white text-black font-bold
                         text-[9px] sm:text-[10px] md:text-xs tracking-[0.15em] uppercase
                         px-5 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4
                         transition-all duration-300
                         hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-[1.03]
                         active:scale-95"
            >
              Tentang Kami
              <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            <a
              href="#cta"
              className="inline-flex items-center rounded-full
                         border border-white/20 text-white/60 font-bold
                         text-[9px] sm:text-[10px] md:text-xs tracking-[0.15em] uppercase
                         px-5 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4
                         transition-all duration-300
                         hover:border-white/50 hover:text-white hover:bg-white/5
                         active:scale-95"
            >
              Bergabung
            </a>
          </div>

        </div>
      </div>

      <div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2
                   flex-col items-center gap-2 pointer-events-none
                   hidden sm:flex"
        style={{ zIndex: 3 }}
      >
        <span className="text-[8px] tracking-[0.45em] text-white/20 uppercase font-mono">scroll</span>
        <div className="w-px h-8 sm:h-10 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  );
};

export default HeroSection;
