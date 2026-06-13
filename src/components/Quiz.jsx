import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { quizQuestions } from '../data/moduleData';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" }
      );
    }
  }, [currentQuestion, quizFinished]);

  const handleOptionClick = (index) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);
    if (index === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    return (
      <div ref={containerRef} className="max-w-2xl mx-auto py-20 px-8 flex flex-col items-center justify-center min-h-[80vh] text-center">
        <div className="w-32 h-32 rounded-full border-4 border-white/20 flex items-center justify-center mb-8 relative aurora-border">
          <span className="text-4xl font-black">{percentage}%</span>
        </div>
        <h2 className="text-4xl font-black mb-4">Quiz Selesai!</h2>
        <p className="text-xl text-neutral-400 mb-8">
          Anda menjawab {score} dari {quizQuestions.length} pertanyaan dengan benar.
        </p>
        <button 
          onClick={handleRestart}
          className="px-8 py-4 bg-white text-black font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <RotateCcw size={20} />
          Ulangi Quiz
        </button>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto py-20 px-8 min-h-[80vh] flex flex-col justify-center">
      <div className="mb-8 flex items-center justify-between">
        <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-bold tracking-widest text-neutral-400">
          PERTANYAAN {currentQuestion + 1} / {quizQuestions.length}
        </div>
        <div className="text-sm font-bold text-neutral-500">
          SKOR: <span className="text-white">{score}</span>
        </div>
      </div>

      <div ref={containerRef}>
        <h2 className="text-3xl md:text-4xl font-bold mb-10 leading-tight">
          {question.question}
        </h2>

        <div className="space-y-4">
          {question.options.map((option, index) => {
            let buttonClass = "w-full text-left p-6 rounded-2xl border transition-all duration-300 ";
            
            if (!showResult) {
              buttonClass += "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30";
            } else {
              if (index === question.answer) {
                buttonClass += "border-green-500 bg-green-500/10 text-green-400";
              } else if (index === selectedOption) {
                buttonClass += "border-red-500 bg-red-500/10 text-red-400 opacity-50";
              } else {
                buttonClass += "border-white/5 bg-white/[0.02] opacity-50";
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionClick(index)}
                disabled={showResult}
                className={buttonClass}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{option}</span>
                  {showResult && index === question.answer && <CheckCircle2 className="text-green-500" />}
                  {showResult && index === selectedOption && index !== question.answer && <XCircle className="text-red-500" />}
                </div>
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-10 flex justify-end">
            <button
              onClick={handleNext}
              className="px-8 py-4 bg-white text-black font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-transform"
            >
              {currentQuestion < quizQuestions.length - 1 ? 'Selanjutnya' : 'Lihat Hasil'}
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
