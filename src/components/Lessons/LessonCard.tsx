// src/components/lessons/LessonCard.tsx

import React from 'react';
import { CheckCircle, Circle, Lock } from 'lucide-react';

interface LessonCardProps {
  title: string;
  description: string;
  xp: number;
  completed: boolean;
  icon: string;
  onClick: () => void;
  locked?: boolean;
}

const LessonCard: React.FC<LessonCardProps> = ({
  title,
  description,
  xp,
  completed,
  icon,
  onClick,
  locked = false,
}) => {
  return (
    <div
      className={`cursor-pointer transition-transform hover:scale-105 rounded-xl border p-5 shadow-md bg-white dark:bg-gray-800 dark:border-gray-700 relative group
        ${completed ? 'opacity-80' : ''}
        ${locked ? 'opacity-50 pointer-events-none' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        {locked ? (
          <Lock className="text-gray-400" size={20} />
        ) : completed ? (
          <CheckCircle className="text-green-500" size={20} />
        ) : (
          <Circle className="text-gray-400" size={20} />
        )}
      </div>
      <h2 className="text-lg font-semibold mb-1 text-gray-800 dark:text-white group-hover:text-blue-600 transition-colors">
        {title}
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-2">
        {description}
      </p>
      <div className="mt-3 text-sm font-medium text-blue-500">
        +{xp} XP
      </div>
      {locked && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/80 dark:bg-gray-900/80 rounded-xl p-2 flex items-center gap-2">
            <Lock className="text-gray-400" size={18} />
            <span className="text-gray-500 text-xs">Locked</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonCard;
