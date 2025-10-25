import React, { useState, useEffect } from 'react';
import { Check, X, RotateCcw, ArrowRight, Shuffle } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface CodePuzzleGameProps {
  onComplete: (xp: number) => void;
  onBack: () => void;
  language: 'telugu' | 'english';
}

interface CodeBlock {
  id: number;
  text: string;
  isCorrect: boolean;
}

const CodePuzzleGame: React.FC<CodePuzzleGameProps> = ({ onComplete, onBack, language }) => {
  const { isDark } = useTheme();
  const [currentLevel, setCurrentLevel] = useState(1);
  const [blocks, setBlocks] = useState<CodeBlock[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(90);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);

  const levels = [
    {
      id: 1,
      title: language === 'telugu' ? 'Print Statement Puzzle' : 'Print Statement Puzzle',
      description: language === 'telugu' 
        ? 'Print statement ni correct order lo arrange cheyyi!' 
        : 'Arrange the print statement in correct order!',
      correctOrder: [
        'print("Hello")',
        'name = "Python"',
        'print("Welcome to " + name)'
      ],
      hint: language === 'telugu' ? 'First variable define cheyyi, then use cheyyi!' : 'First define the variable, then use it!'
    },
    {
      id: 2,
      title: language === 'telugu' ? 'Loop Puzzle' : 'Loop Puzzle',
      description: language === 'telugu' 
        ? 'For loop ni correct order lo arrange cheyyi!' 
        : 'Arrange the for loop in correct order!',
      correctOrder: [
        'numbers = [1, 2, 3, 4, 5]',
        'for num in numbers:',
        '    print(num * 2)',
        'print("Done!")'
      ],
      hint: language === 'telugu' ? 'Loop start cheyyadaniki list undali!' : 'You need a list to start the loop!'
    },
    {
      id: 3,
      title: language === 'telugu' ? 'Function Puzzle' : 'Function Puzzle',
      description: language === 'telugu' 
        ? 'Function ni correct order lo arrange cheyyi!' 
        : 'Arrange the function in correct order!',
      correctOrder: [
        'def greet(name):',
        '    message = "Hello " + name',
        '    return message',
        'result = greet("World")',
        'print(result)'
      ],
      hint: language === 'telugu' ? 'Function define cheyyi, then call cheyyi!' : 'Define the function first, then call it!'
    }
  ];

  const currentLevelData = levels[currentLevel - 1];

  useEffect(() => {
    initializeLevel();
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

  const initializeLevel = () => {
    const correctBlocks = currentLevelData.correctOrder.map((text, index) => ({
      id: index,
      text,
      isCorrect: true
    }));

    // Add some wrong blocks
    const wrongBlocks = [
      { id: 100, text: 'print("Wrong!")', isCorrect: false },
      { id: 101, text: 'x = 10', isCorrect: false },
      { id: 102, text: 'if True:', isCorrect: false }
    ];

    const allBlocks = [...correctBlocks, ...wrongBlocks];
    const shuffledBlocks = shuffleArray(allBlocks);
    
    setBlocks(shuffledBlocks);
    setMoves(0);
    setIsCorrect(null);
  };

  const shuffleArray = (array: CodeBlock[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const moveBlock = (fromIndex: number, toIndex: number) => {
    const newBlocks = [...blocks];
    const [movedBlock] = newBlocks.splice(fromIndex, 1);
    newBlocks.splice(toIndex, 0, movedBlock);
    setBlocks(newBlocks);
    setMoves(prev => prev + 1);
  };

  const checkAnswer = () => {
    const currentOrder = blocks.filter(block => block.isCorrect).map(block => block.text);
    const isAnswerCorrect = JSON.stringify(currentOrder) === JSON.stringify(currentLevelData.correctOrder);
    
    setIsCorrect(isAnswerCorrect);
    
    if (isAnswerCorrect) {
      const timeBonus = Math.floor(timeLeft / 15);
      const moveBonus = Math.max(0, 20 - moves);
      const levelScore = 25 + timeBonus + moveBonus;
      setScore(prev => prev + levelScore);
      
      setTimeout(() => {
        if (currentLevel < levels.length) {
          setCurrentLevel(prev => prev + 1);
        } else {
          onComplete(score + levelScore);
        }
      }, 1500);
    }
  };

  const shuffleBlocks = () => {
    setBlocks(shuffleArray(blocks));
    setMoves(prev => prev + 1);
  };

  const getText = (key: string) => {
    const texts = {
      level: language === 'telugu' ? 'Level' : 'Level',
      time: language === 'telugu' ? 'Time' : 'Time',
      score: language === 'telugu' ? 'Score' : 'Score',
      moves: language === 'telugu' ? 'Moves' : 'Moves',
      check: language === 'telugu' ? 'Check' : 'Check',
      shuffle: language === 'telugu' ? 'Shuffle' : 'Shuffle',
      back: language === 'telugu' ? 'Back' : 'Back',
      correct: language === 'telugu' ? 'Dhamma Dham! Correct!' : 'Correct!',
      wrong: language === 'telugu' ? 'Wrong! Try again!' : 'Wrong! Try again!',
      hint: language === 'telugu' ? 'Hint' : 'Hint',
      drag: language === 'telugu' ? 'Blocks ni drag cheyyi!' : 'Drag the blocks!'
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
          🧩 {currentLevelData.title}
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
            {getText('moves')}: {moves}
          </div>
        </div>
      </div>

      {/* Description */}
      <p className={`text-lg mb-6 ${
        isDark ? 'text-gray-300' : 'text-gray-700'
      }`}>
        {currentLevelData.description}
      </p>

      {/* Code Blocks Area */}
      <div className={`${
        isDark ? 'bg-gray-900' : 'bg-gray-50'
      } rounded-2xl p-6 mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {getText('drag')}
          </h3>
          <button
            onClick={shuffleBlocks}
            className={`flex items-center space-x-2 px-3 py-1 rounded-lg text-sm ${
              isDark
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Shuffle className="h-4 w-4" />
            <span>{getText('shuffle')}</span>
          </button>
        </div>
        
        <div className="space-y-3">
          {blocks.map((block, index) => (
            <div
              key={block.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', index.toString());
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const fromIndex = parseInt(e.dataTransfer.getData('text/plain'));
                moveBlock(fromIndex, index);
              }}
              className={`p-4 rounded-xl font-mono text-sm cursor-move transition-all duration-300 ${
                block.isCorrect
                  ? isDark
                    ? 'bg-green-900/20 text-green-300 border-green-700'
                    : 'bg-green-50 text-green-700 border-green-200'
                  : isDark
                    ? 'bg-red-900/20 text-red-300 border-red-700'
                    : 'bg-red-50 text-red-700 border-red-200'
              } border-2 hover:scale-105`}
            >
              {block.text}
            </div>
          ))}
        </div>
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

export default CodePuzzleGame; 