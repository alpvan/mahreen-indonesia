import React, { useState, useEffect, useRef } from 'react';

const NAV_LINKS = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Tentang',  href: '#about' },
  { label: 'Bergabung', href: '#cta' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen]   = useState(false);
  const [active, setActive]   = useState('');
  const [cursorStyle, setCursorStyle] = useState({ opacity: 0, left: 0, width: 0 });
  const linksRef = useRef([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseEnter = (idx) => {
    const el = linksRef.current[idx];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const parentRect = el.closest('nav').getBoundingClientRect();
    setCursorStyle({
      opacity: 1,
      left: rect.left - parentRect.left,
      width: rect.width,
    });
  };

  const handleMouseLeave = () => {
    setCursorStyle(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500
        ${scrolled
          ? 'py-3 bg-black/70 backdrop-blur-2xl border-b border-white/[0.06]'
          : 'py-6 bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between relative">

        
        <a href="#hero" className="relative z-10 flex items-center group">
          <img
            src="/logo.png"
            alt=""
            className="h-8 md:h-10 w-auto object-contain
                       opacity-90 hover:opacity-100 transition-all duration-300
                       group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.5)]"
            onError={e => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextSibling.style.display = 'flex';
            }}
          />
          
          <span
            className="hidden items-center gap-2 font-sans font-black text-lg tracking-widest text-white"
          >
            <span className="w-7 h-7 bg-white text-black flex items-center justify-center font-black text-sm rounded-md">M</span>
            MAHREEN
          </span>
        </a>

        
        <div
          className="hidden md:flex items-center gap-8 relative"
          onMouseLeave={handleMouseLeave}
        >
          
          <span
            className="absolute h-7 top-1/2 -translate-y-1/2 bg-white/8 rounded-full pointer-events-none transition-all duration-300 ease-out"
            style={{
              left:    cursorStyle.left,
              width:   cursorStyle.width,
              opacity: cursorStyle.opacity,
            }}
          />

          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              ref={el => (linksRef.current[idx] = el)}
              href={link.href}
              onMouseEnter={() => handleMouseEnter(idx)}
              onClick={() => setActive(link.href)}
              className={`relative text-[11px] font-bold tracking-[0.25em] uppercase
                transition-colors duration-300 px-3 py-1
                ${active === link.href ? 'text-white' : 'text-white/50 hover:text-white'}`}
            >
              {link.label}
              {active === link.href && (
                <span className="absolute -bottom-1 left-3 right-3 h-[1px] bg-white" />
              )}
            </a>
          ))}

          
          <button
            className="ml-4 text-[11px] font-black tracking-[0.2em] uppercase
                       px-5 py-2.5 rounded-full border border-white/20
                       text-white/70 hover:text-white hover:border-white/60
                       hover:bg-white/5 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]
                       transition-all duration-300"
          >
            Hubungi Kami
          </button>
        </div>

        
        <button
          className="md:hidden relative z-10 w-10 h-10 flex flex-col items-end justify-center gap-1.5 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          <span className={`block h-[1.5px] bg-white transition-all duration-300 origin-right
            ${isOpen ? 'w-6 -rotate-45 translate-y-[5px]' : 'w-6'}`} />
          <span className={`block h-[1.5px] bg-white transition-all duration-300
            ${isOpen ? 'w-0 opacity-0' : 'w-4'}`} />
          <span className={`block h-[1.5px] bg-white transition-all duration-300 origin-right
            ${isOpen ? 'w-6 rotate-45 -translate-y-[5px]' : 'w-5'}`} />
        </button>
      </div>

      
      <div
        className={`md:hidden absolute top-full left-0 w-full
          bg-black/95 backdrop-blur-2xl border-b border-white/[0.06]
          transition-all duration-500 overflow-hidden
          ${isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}
      >
        <div className="flex flex-col items-center py-10 gap-7">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm font-bold tracking-[0.25em] uppercase text-white/50 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button className="mt-2 text-xs font-black tracking-[0.2em] uppercase px-7 py-3 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300">
            Hubungi Kami
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
