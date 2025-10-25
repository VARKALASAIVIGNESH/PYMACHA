import React, { useState, useEffect, useRef } from 'react';
import { Check, X, RotateCcw, Timer, Zap } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface SyntaxRaceGameProps {
  onComplete: (xp: number) => void;
  onBack: () => void;
  language: 'telugu' | 'english';
}

const SyntaxRaceGame: React.FC<SyntaxRaceGameProps> = ({ onComplete, onBack, language }) => {
  const { isDark } = useTheme();
  const [currentLevel, setCurrentLevel] = useState(1);
  const [userInput, setUserInput] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(45);
  const [score, setScore] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const levels = [
    {
      id: 1,
      title: language === 'telugu' ? 'Print Statement Race' : 'Print Statement Race',
      description: language === 'telugu' 
        ? 'Fast ga print statement type cheyyi!' 
        : 'Type the print statement fast!',
      targetCode: 'print("Hello World")',
      hint: language === 'telugu' ? 'Quotes ni correct ga type cheyyi!' : 'Type the quotes correctly!'
    },
    {
      id: 2,
      title: language === 'telugu' ? 'Variable Race' : 'Variable Race',
      description: language === 'telugu' 
        ? 'Variable define cheyyi speed ga!' 
        : 'Define a variable quickly!',
      targetCode: 'name = "Python"',
      hint: language === 'telugu' ? 'Equal sign space undali!' : 'Space after equal sign!'
    },
    {
      id: 3,
      title: language === 'telugu' ? 'Function Race' : 'Function Race',
      description: language === 'telugu' 
        ? 'Function ni speed ga type cheyyi!' 
        : 'Type the function quickly!',
      targetCode: 'def greet(name):\n    return "Hello " + name',
      hint: language === 'telugu' ? 'Indentation important!' : 'Indentation is important!'
    }
  ];

  const currentLevelData = levels[currentLevel - 1];

  useEffect(() => {
    setUserInput('');
    setIsTyping(false);
    setStartTime(null);
    setWpm(0);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentLevel]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else {
      onComplete(score);
    }
  }, [timeLeft, score, onComplete]);

  useEffect(() => {
    if (userInput && !isTyping) {
      setIsTyping(true);
      setStartTime(Date.now());
    }
  }, [userInput, isTyping]);

  useEffect(() => {
    if (isTyping && startTime) {
      const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
      const wordsTyped = userInput.split(' ').length;
      const currentWpm = Math.round(wordsTyped / timeElapsed);
      setWpm(currentWpm);
    }
  }, [userInput, isTyping, startTime]);

  const checkAnswer = () => {
    const isAnswerCorrect = userInput.trim() === currentLevelData.targetCode;
    setIsCorrect(isAnswerCorrect);
    
    if (isAnswerCorrect) {
      const timeBonus = Math.floor(timeLeft / 5);
      const speedBonus = Math.floor(wpm / 2);
      const accuracyBonus = 10;
      const levelScore = 30 + timeBonus + speedBonus + accuracyBonus;
      setScore(prev => prev + levelScore);
      
      setTimeout(() => {
        if (currentLevel < levels.length) {
          setCurrentLevel(prev => prev + 1);
          setIsCorrect(null);
        } else {
          onComplete(score + levelScore);
        }
      }, 1500);
    }
  };

  const resetLevel = () => {
    setUserInput('');
    setIsCorrect(null);
    setIsTyping(false);
    setStartTime(null);
    setWpm(0);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const getText = (key: string) => {
    const texts = {
      level: language === 'telugu' ? 'Level' : 'Level',
      time: language === 'telugu' ? 'Time' : 'Time',
      score: language === 'telugu' ? 'Score' : 'Score',
      wpm: language === 'telugu' ? 'WPM' : 'WPM',
      check: language === 'telugu' ? 'Check' : 'Check',
      reset: language === 'telugu' ? 'Reset' : 'Reset',
      back: language === 'telugu' ? 'Back' : 'Back',
      correct: language === 'telugu' ? 'Dhamma Dham! Correct!' : 'Correct!',
      wrong: language === 'telugu' ? 'Wrong! Try again!' : 'Wrong! Try again!',
      hint: language === 'telugu' ? 'Hint' : 'Hint',
      type: language === 'telugu' ? 'Code ni type cheyyi:' : 'Type the code:',
      placeholder: language === 'telugu' ? 'Code ni type cheyyi...' : 'Type your code here...'
    };
    return texts[key as keyof typeof texts];
  };

  return (
    <div className={`${
      isDark ? 'bg-gray-800' : 'bg-white'
    } rounded-3xl p-8 shadow-2xl border-2 ${
      isDark ? 'border-gray-700' : 'border-gray-200'
    } max-w-4xl mx-auto`}>
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className={`text-3xl font-bold ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          ⚡ {currentLevelData.title}
        </h2>
        <button
          onClick={onBack}
          className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
            isDark
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {getText('back')}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className={`text-center p-3 rounded-xl ${
          isDark ? 'bg-gray-700' : 'bg-gray-100'
        }`}>
          <div className={`text-lg font-bold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {getText('level')} {currentLevel}/3
          </div>
        </div>
        <div className={`text-center p-3 rounded-xl ${
          isDark ? 'bg-gray-700' : 'bg-gray-100'
        }`}>
          <div className={`text-lg font-bold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {getText('time')}: {timeLeft}s
          </div>
        </div>
        <div className={`text-center p-3 rounded-xl ${
          isDark ? 'bg-gray-700' : 'bg-gray-100'
        }`}>
          <div className={`text-lg font-bold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {getText('score')}: {score}
          </div>
        </div>
        <div className={`text-center p-3 rounded-xl ${
          isDark ? 'bg-gray-700' : 'bg-gray-100'
        }`}>
          <div className={`text-lg font-bold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {getText('wpm')}: {wpm}
          </div>
        </div>
      </div>

      {/* Description */}
      <p className={`text-lg mb-6 ${
        isDark ? 'text-gray-300' : 'text-gray-700'
      }`}>
        {currentLevelData.description}
      </p>

      {/* Target Code Display */}
      <div className={`${
        isDark ? 'bg-gray-900' : 'bg-gray-50'
      } rounded-2xl p-6 mb-6 border-2 ${
        isDark ? 'border-gray-600' : 'border-gray-300'
      }`}>
        <h3 className={`font-bold mb-4 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          {language === 'telugu' ? 'Target Code:' : 'Target Code:'}
        </h3>
        <div className={`font-mono text-lg p-4 rounded-xl ${
          isDark ? 'bg-gray-800 text-green-300' : 'bg-white text-green-700'
        } border-2 ${
          isDark ? 'border-green-600' : 'border-green-300'
        }`}>
          {currentLevelData.targetCode}
        </div>
      </div>

      {/* Code Input */}
      <div className={`${
        isDark ? 'bg-gray-900' : 'bg-gray-50'
      } rounded-2xl p-6 mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {getText('type')}
          </h3>
          <button
            onClick={resetLevel}
            className={`flex items-center space-x-2 px-3 py-1 rounded-lg text-sm ${
              isDark
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <RotateCcw className="h-4 w-4" />
            <span>{getText('reset')}</span>
          </button>
        </div>
        
        <textarea
          ref={inputRef}
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className={`w-full h-32 p-4 rounded-xl font-mono text-sm resize-none ${
            isDark
              ? 'bg-gray-800 text-white border-gray-600'
              : 'bg-white text-gray-900 border-gray-300'
          } border-2 focus:outline-none focus:border-blue-500`}
          placeholder={getText('placeholder')}
          autoFocus
        />
      </div>

      {/* Hint */}
      <div className={`${
        isDark ? 'bg-blue-900/20' : 'bg-blue-50'
      } rounded-xl p-4 mb-6 border-2 ${
        isDark ? 'border-blue-700' : 'border-blue-200'
      }`}>
        <div className={`font-bold mb-2 ${
          isDark ? 'text-blue-300' : 'text-blue-700'
        }`}>
          💡 {getText('hint')}:
        </div>
        <div className={`${
          isDark ? 'text-blue-200' : 'text-blue-600'
        }`}>
          {currentLevelData.hint}
        </div>
      </div>

      {/* Result Message */}
      {isCorrect !== null && (
        <div className={`mb-6 p-4 rounded-xl text-center font-bold ${
          isCorrect
            ? isDark ? 'bg-green-900/20 text-green-300 border-green-700' : 'bg-green-50 text-green-700 border-green-200'
            : isDark ? 'bg-red-900/20 text-red-300 border-red-700' : 'bg-red-50 text-red-700 border-red-200'
        } border-2`}>
          {isCorrect ? (
            <div className="flex items-center justify-center space-x-2">
              <Check className="h-5 w-5" />
              <span>{getText('correct')}</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <X className="h-5 w-5" />
              <span>{getText('wrong')}</span>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={checkAnswer}
          disabled={isCorrect === true}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
            isCorrect === true
              ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
              : isDark
                ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white hover:scale-105'
                : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white hover:scale-105'
          }`}
        >
          <Check className="h-5 w-5" />
          <span>{getText('check')}</span>
        </button>
      </div>
    </div>
  );
};

export default SyntaxRaceGame; 