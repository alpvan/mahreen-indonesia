import React, { useState } from 'react';
import TextScramble from './TextScramble';
import ElectricBorderCard from './ElectricBorderCard';

const WelcomeScreen = ({ onEnter }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onEnter(name.trim());
    }
  };

  return (
    <div className="welcome-screen animate-fadeIn">
      <ElectricBorderCard className="w-[90%] max-w-[500px]">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4 animate-glitch-1">
            <TextScramble text="MAHREEN INDONESIA" />
          </h1>
          <p className="text-gray-400 mb-8 leading-relaxed">
            <TextScramble text="Mari berkarya melalui kreativitas dan teknologi. Siapa namamu, kreator muda?" delay={500} />
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              className="name-input bg-black border border-white/20 p-4 rounded-xl text-center text-white focus:border-white focus:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all outline-none"
              placeholder="Masukkan namamu..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
            <button 
              type="submit" 
              className="btn-primary mt-2 bg-white text-black font-bold py-3 px-6 rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] transition-all uppercase tracking-wider disabled:opacity-50 disabled:scale-100 disabled:shadow-none"
              disabled={!name.trim()}
            >
              Mulai Perjalanan
            </button>
          </form>
        </div>
      </ElectricBorderCard>
    </div>
  );
};

export default WelcomeScreen;
