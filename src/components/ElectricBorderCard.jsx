import React from 'react';

const ElectricBorderCard = ({ children, className = '', delay = 0 }) => {
  return (
    <div
      className={`relative rounded-3xl p-[1.5px] overflow-hidden ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-100%] w-[300%] h-[300%]"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 160deg, rgba(255,255,255,0.15) 190deg, rgba(255,255,255,0.9) 210deg, rgba(255,255,255,0.15) 230deg, transparent 260deg, transparent 360deg)',
          animation: 'aurora-spin 5s linear infinite',
        }}
      />

      
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-100%] w-[300%] h-[300%]"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 160deg, rgba(255,255,255,0.05) 190deg, rgba(255,255,255,0.5) 210deg, rgba(255,255,255,0.05) 230deg, transparent 260deg, transparent 360deg)',
          animation: 'aurora-spin 5s linear infinite',
          filter: 'blur(20px)',
        }}
      />

      
      <div className="relative z-10 w-full h-full rounded-[calc(1.5rem-1.5px)] bg-black">
        {children}
      </div>
    </div>
  );
};

export default ElectricBorderCard;
