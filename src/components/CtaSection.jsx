import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ElectricBorderCard from './ElectricBorderCard';

gsap.registerPlugin(ScrollTrigger);

const CtaSection = () => {
  const sectionRef = useRef(null);
  const cardRef    = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 80, opacity: 0, scale: 0.96, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: cardRef.current, start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center justify-center
                 py-20 sm:py-24 px-5 sm:px-8 md:px-12
                 bg-black overflow-hidden"
      style={{ minHeight: '80vh' }}
    >
      
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2
                        w-[80vw] h-[60vh] max-w-[900px] bg-white/[0.015] rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto">
        <div ref={cardRef}>
          <ElectricBorderCard>
            <div className="px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-20 md:py-24
                            flex flex-col items-center text-center gap-6 sm:gap-8">

              
              <div className="flex items-center gap-3">
                <span className="block w-5 sm:w-6 h-px bg-white/30" />
                <span className="text-[9px] sm:text-[11px] tracking-[0.35em] text-white/30 uppercase font-mono">
                  Mulai Perjalanan
                </span>
                <span className="block w-5 sm:w-6 h-px bg-white/30" />
              </div>

              
              <h2 className="font-sans font-black leading-[1.05] tracking-tight text-white">
                <span className="block text-[clamp(3rem,10vw,6rem)]">Siap</span>
                <span className="block text-[clamp(3rem,10vw,6rem)] text-white/20 -mt-1">Berkarya?</span>
              </h2>

              
              <p className="text-white/40 text-sm sm:text-base md:text-lg max-w-md leading-relaxed">
                Bergabunglah dengan ribuan pemuda Indonesia yang telah memilih untuk bermimpi lebih besar dan bergerak lebih cepat.
              </p>

              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2 w-full sm:w-auto">
                <button
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full
                             bg-white text-black font-black
                             text-[10px] sm:text-sm tracking-[0.15em] uppercase
                             px-8 sm:px-10 py-4 sm:py-5
                             transition-all duration-300
                             hover:shadow-[0_0_60px_rgba(255,255,255,0.35)] hover:scale-[1.03]"
                >
                  Bergabung Sekarang
                  <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>

                <button
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full
                             border border-white/20 text-white font-bold
                             text-[10px] sm:text-sm tracking-[0.15em] uppercase
                             px-8 sm:px-10 py-4 sm:py-5
                             transition-all duration-300
                             hover:border-white/50 hover:bg-white/5"
                >
                  Pelajari Lebih
                </button>
              </div>

            </div>
          </ElectricBorderCard>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
