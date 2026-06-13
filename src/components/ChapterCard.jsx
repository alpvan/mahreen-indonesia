import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const ChapterCard = ({ chapter }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 50, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }
      );
    }
  }, [chapter.id]);

  return (
    <div ref={cardRef} className="max-w-4xl mx-auto py-12 px-8 min-h-screen flex flex-col justify-center">
      <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-bold tracking-widest text-neutral-400 mb-6 w-max">
        BAB {chapter.id}
      </div>
      
      <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
        {chapter.title}
      </h2>
      
      <p className="text-xl md:text-2xl text-neutral-400 mb-12 font-light border-l-4 border-white pl-6">
        {chapter.summary}
      </p>
      
      <div 
        className="prose prose-invert prose-lg max-w-none 
          prose-headings:font-outfit prose-headings:font-bold 
          prose-p:text-neutral-300 prose-p:leading-relaxed
          prose-li:text-neutral-300 prose-ul:list-disc
          bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm"
        dangerouslySetInnerHTML={{ __html: chapter.content }}
      />
    </div>
  );
};

export default ChapterCard;
