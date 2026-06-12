import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SplitChars = ({ text }) => (
  <span className="inline">
    {text.split('').map((ch, i) => (
      <span
        key={i}
        className="char-reveal inline-block whitespace-pre"
        style={{ opacity: 0.08 }}
      >
        {ch}
      </span>
    ))}
  </span>
);

const TextReveal = () => {
  const containerRef = useRef(null);
  const textRef      = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const chars = textRef.current?.querySelectorAll('.char-reveal');
      if (!containerRef.current || !chars?.length) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          start: 'center center',
          end: '+=2000',
          scrub: 1,
        },
      });

      tl.to(chars, {
        opacity: 1,
        color: '#FFFFFF',
        textShadow: '0 0 30px rgba(255,255,255,0.8)',
        duration: 2.5,
        stagger: 0.07,
        ease: 'power2.out',
      })
        .to(chars, {
          color: '#cccccc',
          textShadow: '0 0 40px rgba(255,255,255,0.6)',
          duration: 1.5,
          ease: 'sine.inOut',
        }, '-=0.5')
        .to(chars, {
          color: '#888888',
          textShadow: 'none',
          duration: 1.5,
        }, '+=1')
        .to({}, { duration: 1.5 })
        .to(textRef.current, {
          opacity: 0,
          y: -40,
          filter: 'blur(8px)',
          duration: 1.5,
          ease: 'power2.in',
        });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex justify-center items-center
                 text-white overflow-hidden relative bg-black
                 px-5 sm:px-8 md:px-12"
    >
      
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(40,40,40,0.4)_0%,#000_65%)]" />

      <div className="relative z-10 w-full max-w-3xl text-center">
        
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 sm:w-16 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
          <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="3" stroke="#fff" strokeWidth="1" opacity="0.8" />
            <circle cx="12" cy="12" r="7" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
          </svg>
          <div className="w-12 sm:w-16 h-px bg-gradient-to-l from-transparent via-white to-transparent opacity-50" />
        </div>

        
        <p
          ref={textRef}
          className="font-sans font-light leading-snug will-change-[opacity,transform]
                     text-[clamp(1.4rem,4.5vw,3.5rem)]"
          style={{ letterSpacing: '0.01em' }}
        >
          <SplitChars text="Teknologi bukan sekadar alat, ia adalah kuas bagi generasi muda untuk melukis masa depan yang belum pernah terbayangkan." />
        </p>

        
        <div className="flex items-center justify-center gap-3 mt-8">
          <div className="w-12 sm:w-16 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
          <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" stroke="#fff" strokeWidth="1" fill="none" opacity="0.5" />
          </svg>
          <div className="w-12 sm:w-16 h-px bg-gradient-to-l from-transparent via-white to-transparent opacity-50" />
        </div>
      </div>
    </section>
  );
};

export default TextReveal;
