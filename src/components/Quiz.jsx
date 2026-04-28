import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QUIZ_QUESTIONS } from '../data/ElectionData';
import { CheckCircle2, XCircle, RefreshCcw, Award, ArrowRight } from 'lucide-react';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [answeredCount, setAnsweredCount] = useState(0);

  const handleAnswerOptionClick = (option) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(option);
    const correct = option === QUIZ_QUESTIONS[currentQuestion].answer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore((prev) => prev + 1);
    }

    setAnsweredCount((prev) => prev + 1);

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < QUIZ_QUESTIONS.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowScore(true);
      }
    }, 1200);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
    setIsCorrect(null);
    setAnsweredCount(0);
  };

  return (
    <div className="fade-in max-w-4xl mx-auto">
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-4xl font-bold mb-3">Knowledge Challenge</h2>
        <p className="text-text-muted text-lg">Test your understanding of the world's largest democratic process.</p>
      </div>

      <AnimatePresence mode="wait">
        {showScore ? (
          <motion.div 
            key="score"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="glass-card text-center py-12 px-6"
          >
            <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-primary/30 shadow-2xl shadow-primary/20">
              <Award size={56} className="text-primary" />
            </div>
            <h3 className="text-4xl font-bold mb-4">Quiz Complete!</h3>
            <div className="text-5xl font-black mb-6 gradient-text">
              {score} / {QUIZ_QUESTIONS.length}
            </div>
            <p className="text-xl text-text-muted mb-10 max-w-md mx-auto">
              {score === QUIZ_QUESTIONS.length 
                ? "Incredible! You're a Master of Democracy." 
                : score >= QUIZ_QUESTIONS.length / 2 
                ? "Great job! You have a solid understanding." 
                : "Good effort! Keep learning about the process."}
            </p>
            <button 
              onClick={resetQuiz}
              className="btn-primary"
            >
              <RefreshCcw size={20} />
              Try Again
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20">
                  {currentQuestion + 1}
                </div>
                <span className="text-sm font-bold uppercase tracking-widest text-primary/80">Question</span>
              </div>
              <span className="text-xs text-text-muted px-4 py-1.5 bg-white/5 rounded-full border border-glass-border font-medium">
                Progress: {Math.round(((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100)}%
              </span>
            </div>
            
            <div className="mb-10">
              <div className="w-full bg-white/5 h-2 rounded-full mb-10 overflow-hidden border border-glass-border">
                <motion.div 
                  className="bg-primary h-full shadow-[0_0_15px_rgba(249,115,22,0.5)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              
              <h4 className="text-2xl md:text-3xl font-bold mb-10 leading-tight">
                {QUIZ_QUESTIONS[currentQuestion].question}
              </h4>
              
              <div className="grid grid-cols-1 gap-4">
                {QUIZ_QUESTIONS[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerOptionClick(option)}
                    disabled={selectedOption !== null}
                    className={`quiz-option ${
                      selectedOption === option
                        ? isCorrect 
                          ? 'bg-secondary/20 border-secondary/50 text-secondary' 
                          : 'bg-red-500/20 border-red-500/50 text-red-400'
                        : selectedOption !== null && option === QUIZ_QUESTIONS[currentQuestion].answer
                          ? 'bg-secondary/10 border-secondary/30 text-secondary/70'
                          : ''
                    }`}
                  >
                    <span className="font-semibold">{option}</span>
                    <AnimatePresence>
                      {selectedOption === option && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="ml-4"
                        >
                          {isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-glass-border flex justify-between items-center text-xs text-text-muted font-medium uppercase tracking-widest">
              <span>Multiple Choice</span>
              <div className="flex items-center gap-2">
                <span>Select one to continue</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Quiz;
