import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

const LoadingScreen = ({ onComplete }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const progressRef = useRef(null);
  const progressTextRef = useRef(null);
  const [barWidth, setBarWidth] = useState(0);
  const [progressNum, setProgressNum] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animId;
    let particles = [];
    let formed = false;
    let holdTimer = null;

    
    const buildTextCoords = () => {
      const off = document.createElement('canvas');
      off.width = canvas.width;
      off.height = canvas.height;
      const octx = off.getContext('2d');

      const isMobile = canvas.width < 768;
      const size1 = isMobile ? 52 : 110;
      const size2 = isMobile ? 20 : 42;

      octx.clearRect(0, 0, off.width, off.height);
      octx.fillStyle = '#fff';
      octx.font = `900 ${size1}px "Outfit", sans-serif`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText('BERKARYA', off.width / 2, off.height / 2 - (isMobile ? 28 : 55));

      octx.font = `300 ${size2}px "Inter", sans-serif`;
      octx.letterSpacing = '0.3em';
      octx.fillText('Untuk Indonesia', off.width / 2, off.height / 2 + (isMobile ? 30 : 65));

      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const coords = [];
      const step = isMobile ? 4 : 5;
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] > 128) {
            coords.push({ x, y });
          }
        }
      }
      return coords;
    };

    const targets = buildTextCoords();

    
    targets.forEach(t => {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 400 + 100;
      particles.push({
        x: canvas.width / 2 + Math.cos(angle) * dist,
        y: canvas.height / 2 + Math.sin(angle) * dist,
        tx: t.x, ty: t.y,
        size: Math.random() * 1.8 + 0.5,
        alpha: Math.random() * 0.5 + 0.5,
        ease: Math.random() * 0.06 + 0.025,
        trail: [],
      });
    });

    
    let prog = 0;
    const progInterval = setInterval(() => {
      prog += Math.random() * 12 + 3;
      if (prog >= 100) { prog = 100; clearInterval(progInterval); }
      setBarWidth(prog);
      setProgressNum(Math.floor(prog));
    }, 120);

    const render = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      let settled = 0;

      particles.forEach(p => {
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 0.8) settled++;

        p.x += dx * p.ease;
        p.y += dy * p.ease;

        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        ctx.fill();

        
        if (p.size > 1.2) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,0.04)`;
          ctx.fill();
        }
      });

      if (settled > particles.length * 0.97 && !formed) {
        formed = true;
        clearInterval(progInterval);
        setBarWidth(100);
        setProgressNum(100);

        
        holdTimer = setTimeout(() => {
          gsap.to(containerRef.current, {
            yPercent: -105,
            duration: 1.4,
            ease: 'power4.inOut',
            onComplete: onComplete
          });
        }, 1000);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
      clearInterval(progInterval);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-black overflow-hidden flex flex-col items-center justify-end pb-16 md:pb-20"
    >
      
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
          style={{ animation: 'scan-line 3s linear infinite' }}
        />
      </div>

      
      <div className="relative z-10 w-full max-w-lg px-8 flex flex-col gap-3">
        
        <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-300 ease-out"
            style={{
              width: `${barWidth}%`,
              boxShadow: '0 0 12px rgba(255,255,255,0.9), 0 0 30px rgba(255,255,255,0.4)'
            }}
          />
        </div>

        
        <div className="flex justify-between items-center">
          <span className="text-[10px] md:text-xs font-mono tracking-[0.3em] text-white/30 uppercase">
            Mahreen Indonesia
          </span>
          <span className="text-[10px] md:text-xs font-mono tracking-widest text-white">
            {progressNum}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
