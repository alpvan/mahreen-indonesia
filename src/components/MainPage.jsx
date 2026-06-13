import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import MagicCursor from './MagicCursor';
import BackgroundParticles from './BackgroundParticles';
import Sidebar from './Sidebar';
import ChapterCard from './ChapterCard';
import Quiz from './Quiz';
import { chapters } from '../data/moduleData';

const MainPage = () => {
  const containerRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);
  const [showQuiz, setShowQuiz] = useState(false);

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
      className="relative w-full min-h-screen bg-black text-white selection:bg-white selection:text-black flex"
    >
      <MagicCursor />
      <BackgroundParticles />
      
      <Sidebar 
        activeChapter={activeChapter} 
        setActiveChapter={setActiveChapter} 
        showQuiz={showQuiz} 
        setShowQuiz={setShowQuiz} 
      />
      
      <main className="ml-80 flex-1 relative z-10 p-8 min-h-screen overflow-x-hidden">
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
