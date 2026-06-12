import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ElectricBorderCard from './ElectricBorderCard';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Kreativitas',
    desc: 'Kami percaya setiap ide adalah benih yang menunggu untuk disiram oleh kreativitas tanpa batas.',
  },
  {
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Teknologi',
    desc: 'Dari kode hingga desain, kami menjadikan teknologi sebagai kanvas karya generasi bangsa.',
  },
  {
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Komunitas',
    desc: 'Bergabunglah dengan ribuan kreator muda yang bersatu membangun ekosistem inovasi Indonesia.',
  },
];

const AboutSection = () => {
  const sectionRef = useRef(null);
  const titleRef   = useRef(null);
  const pillarsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 60, opacity: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 85%' },
      });

      pillarsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          y: 50, opacity: 0, duration: 1, ease: 'power3.out',
          delay: i * 0.12,
          scrollTrigger: { trigger: el, start: 'top 90%' },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center
                 py-20 sm:py-24 px-5 sm:px-8 md:px-12
                 bg-black overflow-hidden"
    >
      
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[70vw] h-[60vh] max-w-[800px] bg-white/[0.012] rounded-full blur-[150px]" />
      </div>

      
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.1]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">

        
        <div ref={titleRef} className="mb-12 sm:mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-4 sm:mb-5">
            <span className="block w-6 sm:w-8 h-px bg-white/30" />
            <span className="text-[9px] sm:text-[11px] tracking-[0.35em] text-white/30 uppercase font-mono">Tentang Kami</span>
          </div>
          <h2 className="font-sans font-black text-[clamp(2.5rem,7vw,5rem)] leading-[1.05] text-white max-w-3xl">
            Menggerakkan<br />
            <span className="text-white/20">Generasi Muda</span><br />
            Indonesia
          </h2>
          <p className="mt-5 sm:mt-6 text-white/40 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed">
            Mahreen Indonesia adalah jembatan antara potensi besar pemuda dan realita dunia global yang terus bergerak maju.
          </p>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {PILLARS.map((p, i) => (
            <div key={i} ref={el => (pillarsRef.current[i] = el)}>
              <ElectricBorderCard>
                <div className="p-6 sm:p-8 md:p-10 flex flex-col gap-4 sm:gap-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl border border-white/10
                                  flex items-center justify-center text-white/60">
                    {p.icon}
                  </div>
                  <h3 className="font-sans font-black text-xl sm:text-2xl text-white tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </ElectricBorderCard>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
