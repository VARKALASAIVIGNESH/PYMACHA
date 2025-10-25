import React from 'react';
import { Play, Award, Clock, Zap } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface ChallengeCardProps {
  challenge: {
    id: string;
    title: string;
    description: string;
    xp: number;
    type: string;
    difficulty: string;
  };
  onClick: () => void;
  language: 'telugu' | 'english';
}

const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge, onClick, language }) => {
  const { isDark } = useTheme();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'debug':
        return '🐛';
      case 'puzzle':
        return '🧩';
      case 'speed':
        return '⚡';
      default:
        return '🎯';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'from-green-400 to-green-600';
      case 'medium':
        return 'from-yellow-400 to-orange-500';
      case 'hard':
        return 'from-red-400 to-red-600';
      default:
        return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer transform transition-all duration-300 hover:scale-105 ${
        isDark ? 'bg-gray-800' : 'bg-white'
      } rounded-3xl p-6 shadow-xl border-2 ${
        isDark ? 'border-gray-700 hover:border-neon-cyan' : 'border-gray-200 hover:border-primary-300'
      } relative overflow-hidden`}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-20 h-20 bg-neon-purple rounded-full -translate-y-10 translate-x-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-neon-orange rounded-full translate-y-8 -translate-x-8 animate-bounce-slow"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
            {getTypeIcon(challenge.type)}
          </div>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full bg-gradient-to-r ${getDifficultyColor(challenge.difficulty)} text-white text-sm font-medium`}>
            <Clock className="h-3 w-3" />
            <span>{challenge.difficulty}</span>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className={`text-xl font-bold mb-3 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          {challenge.title}
        </h3>

        <p className={`text-sm mb-4 ${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {challenge.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className={`flex items-center space-x-2 ${
            isDark ? 'text-neon-cyan' : 'text-primary-600'
          }`}>
            <Zap className="h-4 w-4" />
            <span className="font-bold text-sm">{challenge.xp} XP</span>
          </div>

          <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
            isDark
              ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white'
              : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white'
          } group-hover:scale-105`}>
            <Play className="h-4 w-4" />
            <span>{language === 'telugu' ? 'Play Now' : 'Play Now'}</span>
          </div>
        </div>

        {/* Hover Effect */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Award className={`h-6 w-6 ${
            isDark ? 'text-neon-orange' : 'text-accent-600'
          } animate-pulse`} />
        </div>
      </div>
    </div>
  );
};

export default ChallengeCard;