
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ALL_QUESTIONS } from './data/questions';
import type { Question } from './types';
import { GameState } from './types';

// --- HELPER FUNCTIONS ---
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const speak = (text: string) => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }
};

// --- SUB-COMPONENTS (Defined inside App.tsx to keep file count low) ---

const ProgressBar: React.FC<{ current: number; total: number }> = ({ current, total }) => {
  const progressPercentage = (current / total) * 100;
  return (
    <div className="w-full bg-gray-200 rounded-full h-4 my-4 overflow-hidden shadow-inner">
      <div
        className="bg-blue-500 h-4 rounded-full transition-all duration-300 ease-in-out"
        style={{ width: `${progressPercentage}%` }}
      ></div>
    </div>
  );
};

const Clock: React.FC<{ hour: number; minute: number }> = ({ hour, minute }) => {
  const minuteDeg = minute * 6;
  const hourDeg = (hour % 12) * 30 + minute * 0.5;

  const numbers = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 mx-auto my-4 sm:my-8">
      <div className="absolute inset-0 bg-white rounded-full shadow-2xl border-8 border-gray-700"></div>
      {/* Clock Numbers */}
      {numbers.map((num) => {
        const angle = num * 30 * (Math.PI / 180);
        const x = 50 + 40 * Math.sin(angle);
        const y = 50 - 40 * Math.cos(angle);
        return (
          <div
            key={num}
            className="absolute text-lg sm:text-xl md:text-2xl font-bold text-gray-800"
            style={{
              top: `${y}%`,
              left: `${x}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {num}
          </div>
        );
      })}
      {/* Center dot */}
      <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-gray-800 rounded-full -translate-x-1/2 -translate-y-1/2 z-10"></div>
      {/* Hour Hand */}
      <div
        className="absolute top-1/2 left-1/2 w-1.5 h-1/4 bg-gray-800 rounded-t-full origin-bottom"
        style={{ transform: `translateX(-50%) translateY(-100%) rotate(${hourDeg}deg)` }}
      ></div>
      {/* Minute Hand */}
      <div
        className="absolute top-1/2 left-1/2 w-1 h-1/3 bg-gray-800 rounded-t-full origin-bottom"
        style={{ transform: `translateX(-50%) translateY(-100%) rotate(${minuteDeg}deg)` }}
      ></div>
    </div>
  );
};

interface OptionButtonProps {
  text: string;
  onClick: () => void;
  isSelected: boolean;
  isCorrect: boolean;
  isIncorrect: boolean;
  isRevealed: boolean;
}

const OptionButton: React.FC<OptionButtonProps> = ({ text, onClick, isSelected, isCorrect, isIncorrect, isRevealed }) => {
  const baseClasses = "w-full text-center text-base sm:text-lg font-semibold p-3 sm:p-4 my-2 rounded-xl shadow-md transition-all duration-200 ease-in-out transform focus:outline-none focus:ring-4 focus:ring-opacity-50";
  
  const stateClasses = useMemo(() => {
    if (isRevealed) {
      if (isCorrect) return 'bg-green-500 text-white ring-green-300 scale-105';
      if (isIncorrect) return 'bg-red-500 text-white ring-red-300';
      return 'bg-white text-gray-800 opacity-60';
    }
    if (isSelected) {
      return 'bg-blue-500 text-white ring-blue-300 scale-105';
    }
    return 'bg-white text-gray-800 hover:bg-blue-100 hover:scale-102';
  }, [isRevealed, isCorrect, isIncorrect, isSelected]);

  return (
    <button onClick={onClick} className={`${baseClasses} ${stateClasses}`} disabled={isRevealed}>
      {text}
    </button>
  );
};

const ResultScreen: React.FC<{ score: number; total: number; onRestart: () => void }> = ({ score, total, onRestart }) => {
  const percentage = Math.round((score / total) * 100);
  const message = percentage >= 80 ? "Excellent Work!" : percentage >= 50 ? "Good Job!" : "Keep Practicing!";

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">{message}</h2>
        <p className="text-xl text-gray-600 mb-6">You got</p>
        <p className="text-7xl font-bold text-blue-500 mb-6">
          {score} / {total}
        </p>
        <button
          onClick={onRestart}
          className="bg-blue-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-600 transition-colors duration-300 text-xl transform hover:scale-105"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  const ROUND_SIZE = 10;
  
  const [gameState, setGameState] = useState<GameState>(GameState.Playing);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const startGame = useCallback(() => {
    const shuffledQuestions = shuffleArray(ALL_QUESTIONS).slice(0, ROUND_SIZE);
    setQuestions(shuffledQuestions);
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setScore(0);
    setGameState(GameState.Playing);
  }, []);

  useEffect(() => {
    startGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectAnswer = (index: number) => {
    if (gameState !== GameState.Playing) return;

    setSelectedAnswerIndex(index);
    const selectedText = questions[currentQuestionIndex].options[index];
    speak(selectedText);
  };

  const handleNext = () => {
    // Reveal answers
    if (selectedAnswerIndex !== null && gameState === GameState.Playing) {
        setGameState(GameState.Answered);
        if (selectedAnswerIndex === questions[currentQuestionIndex].correctAnswerIndex) {
            setScore(prev => prev + 1);
        }
    // Move to next question or finish
    } else if (gameState === GameState.Answered) {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedAnswerIndex(null);
            setGameState(GameState.Playing);
        } else {
            setGameState(GameState.Finished);
        }
    }
  };

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 font-sans">
        <p className="text-2xl text-gray-600">Loading Clock...</p>
      </div>
    );
  }

  if (gameState === GameState.Finished) {
    return (
      <main className="bg-blue-50 min-h-screen flex items-center justify-center font-['Poppins']">
        <ResultScreen score={score} total={questions.length} onRestart={startGame} />
      </main>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isRevealed = gameState === GameState.Answered;
  
  return (
    <main style={{fontFamily: "'Poppins', sans-serif"}} className="bg-blue-50 min-h-screen flex flex-col items-center justify-start sm:justify-center p-2 sm:p-4">
      <div className="bg-gray-100 p-4 sm:p-6 rounded-3xl shadow-xl w-full max-w-lg">
        <header className="text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">What time is it?</h1>
          <p className="text-gray-500">Question {currentQuestionIndex + 1} of {questions.length}</p>
          <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
        </header>

        <Clock hour={currentQuestion.time.hour} minute={currentQuestion.time.minute} />
        
        <div className="mt-4 sm:mt-6">
          {currentQuestion.options.map((option, index) => (
            <OptionButton
              key={index}
              text={option}
              onClick={() => handleSelectAnswer(index)}
              isSelected={selectedAnswerIndex === index}
              isRevealed={isRevealed}
              isCorrect={index === currentQuestion.correctAnswerIndex}
              isIncorrect={isRevealed && selectedAnswerIndex === index && index !== currentQuestion.correctAnswerIndex}
            />
          ))}
        </div>

        <div className="mt-4 sm:mt-6 text-center">
            <button
                onClick={handleNext}
                disabled={selectedAnswerIndex === null}
                className="w-full bg-green-500 text-white font-bold py-3 sm:py-4 px-8 rounded-xl shadow-lg hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300 text-lg sm:text-xl transform hover:scale-105"
            >
                {gameState === GameState.Playing ? 'Check Answer' : 'Next'}
            </button>
        </div>
      </div>
       <footer className="text-center text-gray-400 mt-4 text-sm">
        Time Teller Ace
      </footer>
    </main>
  );
};

export default App;
