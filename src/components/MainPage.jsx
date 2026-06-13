import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import MagicCursor from './MagicCursor';
import BackgroundParticles from './BackgroundParticles';
import Sidebar from './Sidebar';
import ChapterCard from './ChapterCard';
import Quiz from './Quiz';
import { chapters } from '../data/moduleData';
import { Menu, X } from 'lucide-react';

const MainPage = () => {
  const containerRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);
  const [showQuiz, setShowQuiz] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: 'power2.out' }
    );
  }, []);

  const currentChapter = chapters.find(c => c.id === activeChapter);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col md:flex-row"
    >
      <MagicCursor />
      <BackgroundParticles />

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-white/10 z-30 relative bg-black/80 backdrop-blur-md">
        <span className="font-black text-xl bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent">MODUL MOTOR</span>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-white">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      <Sidebar 
        activeChapter={activeChapter} 
        setActiveChapter={setActiveChapter} 
        showQuiz={showQuiz} 
        setShowQuiz={setShowQuiz} 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <main className="md:ml-80 flex-1 relative z-10 p-4 md:p-8 min-h-screen overflow-x-hidden">
        {showQuiz ? (
          <Quiz />
        ) : (
          <ChapterCard chapter={currentChapter} />
        )}
      </main>
    </div>
  );
};

export default MainPage;
