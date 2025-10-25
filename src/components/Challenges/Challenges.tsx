import React, { useState } from 'react';
import { Gamepad2, Trophy, Star, Zap, Target, Award, Globe } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { CHALLENGES } from '../../utils/constants';
import ChallengeCard from './ChallengeCard';
import FixBugGame from './FixBugGame';
import CodePuzzleGame from './CodePuzzleGame';
import SyntaxRaceGame from './SyntaxRaceGame';

const Challenges: React.FC = () => {
  const { isDark } = useTheme();
  const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null);
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'completed'>('menu');
  const [score, setScore] = useState(0);
  const [language, setLanguage] = useState<'telugu' | 'english'>('telugu');

  const handleChallengeClick = (challengeId: string) => {
    setSelectedChallenge(challengeId);
    setGameState('playing');
  };

  const handleGameComplete = (xp: number) => {
    setScore(prev => prev + xp);
    setGameState('completed');
    setTimeout(() => {
      setGameState('menu');
      setSelectedChallenge(null);
    }, 3000);
  };

  const handleBackToMenu = () => {
    setGameState('menu');
    setSelectedChallenge(null);
  };

  const renderGame = () => {
    const challenge = CHALLENGES.find(c => c.id === selectedChallenge);
    if (!challenge) return null;

    if (gameState === 'playing') {
      switch (challenge.id) {
        case 'fix-bug':
          return (
            <FixBugGame
              onComplete={handleGameComplete}
              onBack={handleBackToMenu}
              language={language}
            />
          );
        case 'code-puzzle':
          return (
            <CodePuzzleGame
              onComplete={handleGameComplete}
              onBack={handleBackToMenu}
              language={language}
            />
          );
        case 'syntax-race':
          return (
            <SyntaxRaceGame
              onComplete={handleGameComplete}
              onBack={handleBackToMenu}
              language={language}
            />
          );
        default:
          return null;
      }
    }

    if (gameState === 'completed') {
      return (
        <div className={`${
          isDark ? 'bg-gray-800' : 'bg-white'
        } rounded-3xl p-8 shadow-2xl border-2 ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        } text-center`}>
          <div className="text-8xl mb-4 animate-bounce">🎉</div>
          
          <h2 className={`text-4xl font-bold mb-4 ${
            isDark 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple'
              : 'text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600'
          }`}>
            Dhamma Dham!
          </h2>
          
          <p className={`text-xl mb-6 ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Bug ni champesaav ra! Badge vaste! 🏆
          </p>
          
          <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full ${
            isDark
              ? 'bg-gradient-to-r from-neon-orange to-neon-pink text-white'
              : 'bg-gradient-to-r from-accent-500 to-red-500 text-white'
          } font-bold text-lg`}>
            <Zap className="h-5 w-5" />
            <span>+{challenge.xp} XP</span>
          </div>
        </div>
      );
    }

    return null;
  };

  if (gameState !== 'menu') {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {renderGame()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <button
              onClick={() => setLanguage(language === 'telugu' ? 'english' : 'telugu')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                isDark
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Globe className="h-5 w-5" />
              <span>{language === 'telugu' ? 'English' : 'తెలుగు'}</span>
            </button>
          </div>
          <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${
            isDark 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-neon-orange to-neon-pink'
              : 'text-transparent bg-clip-text bg-gradient-to-r from-accent-600 to-red-600'
          }`}>
            {language === 'telugu' ? 'Code Challenges' : 'Code Challenges'}
          </h1>
          <p className={`text-xl md:text-2xl ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            {language === 'telugu' ? 'Let\'s Code, Play & Win! 🎮✨' : 'Let\'s Code, Play & Win! 🎮✨'}
          </p>
        </div>

        {/* Stats Section */}
        <div className={`${
          isDark ? 'bg-gray-800' : 'bg-white'
        } rounded-3xl p-8 shadow-xl border-2 ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        } mb-12`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <Trophy className={`h-8 w-8 mx-auto mb-2 ${
                isDark ? 'text-neon-orange' : 'text-accent-600'
              }`} />
              <div className={`text-2xl font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {score}
              </div>
              <div className={`text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Total XP
              </div>
            </div>
            
            <div>
              <Target className={`h-8 w-8 mx-auto mb-2 ${
                isDark ? 'text-neon-cyan' : 'text-primary-600'
              }`} />
              <div className={`text-2xl font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {CHALLENGES.length}
              </div>
              <div className={`text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {language === 'telugu' ? 'Challenges' : 'Challenges'}
              </div>
            </div>
            
            <div>
              <Star className={`h-8 w-8 mx-auto mb-2 ${
                isDark ? 'text-neon-purple' : 'text-secondary-600'
              }`} />
              <div className={`text-2xl font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                3
              </div>
              <div className={`text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {language === 'telugu' ? 'Badges Earned' : 'Badges Earned'}
              </div>
            </div>
            
            <div>
              <Award className={`h-8 w-8 mx-auto mb-2 ${
                isDark ? 'text-neon-pink' : 'text-pink-600'
              }`} />
              <div className={`text-2xl font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                85%
              </div>
              <div className={`text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {language === 'telugu' ? 'Success Rate' : 'Success Rate'}
              </div>
            </div>
          </div>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {CHALLENGES.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              onClick={() => handleChallengeClick(challenge.id)}
              language={language}
            />
          ))}
        </div>

        {/* Motivational Section */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Gamepad2 className={`h-6 w-6 ${
              isDark ? 'text-neon-cyan' : 'text-primary-600'
            }`} />
            <span className={`text-lg font-bold ${
              isDark ? 'text-neon-cyan' : 'text-primary-600'
            }`}>
              {language === 'telugu' ? 'Ready for More?' : 'Ready for More?'}
            </span>
            <Gamepad2 className={`h-6 w-6 ${
              isDark ? 'text-neon-cyan' : 'text-primary-600'
            }`} />
          </div>
          <p className={`text-lg ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            {language === 'telugu' 
              ? 'Challenges complete cheste badges miluthayi! Keep playing ra! 🚀' 
              : 'Complete challenges to earn badges! Keep playing! 🚀'
            }
          </p>
          
          {/* Fun Achievement */}
          <div className="mt-8 inline-flex items-center space-x-4 px-6 py-3 rounded-2xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white font-bold text-lg">
            <div className="text-2xl">🎯</div>
            <span>
              {language === 'telugu' 
                ? 'Next Challenge: 50 XP away!' 
                : 'Next Challenge: 50 XP away!'
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Challenges;