import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

interface BadgeCardProps {
  badge: {
    id: string;
    name: string;
    description: string;
    icon: string;
  };
  earned?: boolean;
}

const BadgeCard: React.FC<BadgeCardProps> = ({ badge, earned = false }) => {
  const { isDark } = useTheme();

  return (
    <div className={`group transform transition-all duration-300 hover:scale-105 ${
      earned ? 'hover:rotate-3' : ''
    }`}>
      <div className={`relative ${
        isDark ? 'bg-gray-800' : 'bg-white'
      } rounded-2xl p-4 shadow-lg border-2 ${
        earned
          ? isDark
            ? 'border-neon-cyan bg-gradient-to-br from-gray-800 to-gray-700'
            : 'border-primary-500 bg-gradient-to-br from-primary-50 to-secondary-50'
          : isDark
            ? 'border-gray-700 opacity-50'
            : 'border-gray-200 opacity-50'
      } text-center ${earned ? 'shadow-xl' : ''}`}>
        
        {/* Earned Badge Glow */}
        {earned && (
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-cyan to-neon-purple opacity-20 animate-pulse"></div>
        )}
        
        {/* Badge Icon */}
        <div className={`text-4xl mb-3 ${
          earned ? 'animate-bounce-slow' : 'grayscale'
        }`}>
          {badge.icon}
        </div>
        
        {/* Badge Name */}
        <h3 className={`font-bold text-sm mb-2 ${
          earned
            ? isDark
              ? 'text-neon-cyan'
              : 'text-primary-600'
            : isDark
              ? 'text-gray-500'
              : 'text-gray-400'
        }`}>
          {badge.name}
        </h3>
        
        {/* Badge Description */}
        <p className={`text-xs ${
          earned
            ? isDark
              ? 'text-gray-300'
              : 'text-gray-700'
            : isDark
              ? 'text-gray-600'
              : 'text-gray-500'
        }`}>
          {badge.description}
        </p>
        
        {/* Earned Indicator */}
        {earned && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-neon-orange to-neon-pink rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">✓</span>
          </div>
        )}
        
        {/* Lock Icon for Unearned */}
        {!earned && (
          <div className="absolute top-2 right-2 text-gray-400 text-xs">
            🔒
          </div>
        )}
      </div>
    </div>
  );
};

export default BadgeCard;