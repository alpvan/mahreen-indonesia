import React from 'react';
import * as LucideIcons from 'lucide-react';
import { chapters } from '../data/moduleData';

const Sidebar = ({ activeChapter, setActiveChapter, showQuiz, setShowQuiz, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  return (
    <>
      {/* Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      <div className={`w-80 h-screen fixed left-0 top-0 bg-neutral-950 border-r border-white/10 p-6 flex flex-col z-50 transition-transform duration-300
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        
        <div className="mb-8 hidden md:block">
          <h1 className="text-3xl font-black bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent">
            MODUL MOTOR
          </h1>
          <p className="text-sm text-neutral-400 mt-2">Panduan Berkendara Indonesia</p>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 space-y-2 relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-white/5 z-0" />
          
          {chapters.map((chapter) => {
            const Icon = LucideIcons[chapter.icon] || LucideIcons.FileText;
            const isActive = activeChapter === chapter.id && !showQuiz;
            
            return (
              <button
                key={chapter.id}
                onClick={() => {
                  setActiveChapter(chapter.id);
                  setShowQuiz(false);
                  setIsMobileMenuOpen(false); // Close on click for mobile
                }}
                className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-300 relative z-10 group
                  ${isActive 
                    ? 'bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)]' 
                    : 'text-neutral-500 hover:text-white hover:bg-white/5'
                  }`}
              >
                <div className={`p-2 rounded-lg transition-colors ${isActive ? 'bg-white/10' : 'bg-neutral-900 group-hover:bg-neutral-800'}`}>
                  <Icon size={18} className={isActive ? 'text-white' : 'text-neutral-400'} />
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="text-xs font-bold opacity-50">BAB {chapter.id}</span>
                  <span className="text-sm font-medium leading-tight line-clamp-1">{chapter.title}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 pt-6 border-t border-white/10">
          <button
            onClick={() => {
              setShowQuiz(true);
              setIsMobileMenuOpen(false); // Close on click for mobile
            }}
            className={`w-full flex items-center justify-center gap-3 p-4 rounded-xl font-bold transition-all duration-300 aurora-border
              ${showQuiz 
                ? 'bg-white text-black' 
                : 'bg-neutral-900 text-white hover:bg-neutral-800'
              }`}
          >
            <LucideIcons.Gamepad2 size={20} />
            MULAI QUIZ
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
