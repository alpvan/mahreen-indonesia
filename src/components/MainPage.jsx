import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import TextReveal from './TextReveal';
import CtaSection from './CtaSection';
import MagicCursor from './MagicCursor';
import BackgroundParticles from './BackgroundParticles';

gsap.registerPlugin(ScrollTrigger);

const MainPage = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: 'power2.out' }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-black text-white selection:bg-white selection:text-black"
    >
      <MagicCursor />
      <BackgroundParticles />
      <Navbar />
      <div className="relative z-10 w-full">
        <section id="hero"><HeroSection /></section>
        <TextReveal />
        <section id="about"><AboutSection /></section>
        <section id="cta"><CtaSection /></section>
      </div>
    </div>
  );
};

export default MainPage;
