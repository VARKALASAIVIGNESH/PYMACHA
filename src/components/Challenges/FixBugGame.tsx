import React, { useState, useEffect } from 'react';
import { Check, X, RotateCcw, ArrowRight } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface FixBugGameProps {
  onComplete: (xp: number) => void;
  onBack: () => void;
  language: 'telugu' | 'english';
}

const FixBugGame: React.FC<FixBugGameProps> = ({ onComplete, onBack, language }) => {
  const { isDark } = useTheme();
  const [currentLevel, setCurrentLevel] = useState(1);
  const [userCode, setUserCode] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);

  const levels = [
    {
      id: 1,
      title: language === 'telugu' ? 'Syntax Error Fix' : 'Syntax Error Fix',
      description: language === 'telugu' 
        ? 'Code lo syntax error undi, fix cheyyi ra!' 
        : 'There\'s a syntax error in the code, fix it!',
      buggyCode: 'print("Hello World"',
      correctCode: 'print("Hello World")',
      hint: language === 'telugu' ? 'Missing closing bracket undi!' : 'Missing closing bracket!'
    },
    {
      id: 2,
      title: language === 'telugu' ? 'Variable Error' : 'Variable Error',
      description: language === 'telugu' 
        ? 'Variable name lo problem undi!' 
        : 'There\'s a problem with the variable name!',
      buggyCode: 'my-variable = 10',
      correctCode: 'my_variable = 10',
      hint: language === 'telugu' ? 'Python lo variables lo hyphen use cheyyaru!' : 'Python variables cannot have hyphens!'
    },
    {
      id: 3,
      title: language === 'telugu' ? 'Indentation Error' : 'Indentation Error',
      description: language === 'telugu' 
        ? 'Indentation wrong undi!' 
        : 'The indentation is wrong!',
      buggyCode: 'if x > 5:\nprint("Big number")\nelse:\n  print("Small number")',
      correctCode: 'if x > 5:\n    print("Big number")\nelse:\n    print("Small number")',
      hint: language === 'telugu' ? 'Python lo indentation important!' : 'Indentation is important in Python!'
    }
  ];

  const currentLevelData = levels[currentLevel - 1];

  useEffect(() => {
    setUserCode(currentLevelData.buggyCode);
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

  const checkAnswer = () => {
    const isAnswerCorrect = userCode.trim() === currentLevelData.correctCode;
    setIsCorrect(isAnswerCorrect);
    
    if (isAnswerCorrect) {
      const timeBonus = Math.floor(timeLeft / 10);
      const levelScore = 20 + timeBonus;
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
    setUserCode(currentLevelData.buggyCode);
    setIsCorrect(null);
  };

  const getText = (key: string) => {
    const texts = {
      level: language === 'telugu' ? 'Level' : 'Level',
      time: language === 'telugu' ? 'Time' : 'Time',
      score: language === 'telugu' ? 'Score' : 'Score',
      check: language === 'telugu' ? 'Check' : 'Check',
      reset: language === 'telugu' ? 'Reset' : 'Reset',
      back: language === 'telugu' ? 'Back' : 'Back',
      correct: language === 'telugu' ? 'Dhamma Dham! Correct!' : 'Correct!',
      wrong: language === 'telugu' ? 'Wrong! Try again!' : 'Wrong! Try again!',
      hint: language === 'telugu' ? 'Hint' : 'Hint',
      next: language === 'telugu' ? 'Next Level' : 'Next Level'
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
          🐛 {currentLevelData.title}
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
      <div className="grid grid-cols-3 gap-4 mb-6">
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
      </div>

      {/* Description */}
      <p className={`text-lg mb-6 ${
        isDark ? 'text-gray-300' : 'text-gray-700'
      }`}>
        {currentLevelData.description}
      </p>

      {/* Code Editor */}
      <div className={`${
        isDark ? 'bg-gray-900' : 'bg-gray-50'
      } rounded-2xl p-6 mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {language === 'telugu' ? 'Code ni fix cheyyi:' : 'Fix the code:'}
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
          value={userCode}
          onChange={(e) => setUserCode(e.target.value)}
          className={`w-full h-32 p-4 rounded-xl font-mono text-sm resize-none ${
            isDark
              ? 'bg-gray-800 text-white border-gray-600'
              : 'bg-white text-gray-900 border-gray-300'
          } border-2 focus:outline-none focus:border-blue-500`}
          placeholder={language === 'telugu' ? 'Code ni type cheyyi...' : 'Type your code here...'}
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

export default FixBugGame; 