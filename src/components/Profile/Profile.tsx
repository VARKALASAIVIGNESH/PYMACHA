import React, { useMemo, useState } from 'react';
import { Edit, Trophy, Zap, Calendar, Star, Target, Award } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { BADGES } from '../../utils/constants';
import BadgeCard from './BadgeCard';
import { useAuth } from '../../contexts/AuthContext';

const Profile: React.FC = () => {
  const { isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const { user } = useAuth();
  const userInfo = useMemo(() => {
    if (!user) {
      return {
        name: 'Guest',
        email: 'guest@example.com',
        joinDate: new Date().toISOString().slice(0, 10),
        streak: 0,
        totalXP: 0,
        level: 1,
        completedLessons: 0,
        completedChallenges: 0,
        earnedBadges: [] as string[],
      };
    }
    return {
      name: user.name,
      email: user.email,
      joinDate: user.joinDate,
      streak: user.progress.streak,
      totalXP: user.progress.totalXP,
      level: user.progress.level,
      completedLessons: user.progress.completedLessons,
      completedChallenges: user.progress.completedChallenges,
      earnedBadges: user.progress.earnedBadges,
    };
  }, [user]);

  const motivationalMessages = [
    "Nuvvu python cheyadam start chesthe Elon Musk kooda jealous avutadu!",
    "Coding skills develop avthu unnayi ra! Keep going!",
    "Next level ki konchem XP eh migiliundi, push cheyyandi!",
    "Mee progress baga undi, continue chesthune ipo!",
    "Bug fixing lo expert ayyav, proud feel avuthunna!"
  ];

  const [currentMessage] = useState(
    motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)]
  );

  const getXPForNextLevel = (currentLevel: number) => {
    return (currentLevel + 1) * 200;
  };

  const getProgressToNextLevel = () => {
    const xpForNextLevel = getXPForNextLevel(userInfo.level);
    const xpForCurrentLevel = userInfo.level * 200;
    const progress = ((userInfo.totalXP - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;
    return Math.min(100, Math.max(0, progress));
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${
            isDark 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan'
              : 'text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600'
          }`}>
            Mee Profile
          </h1>
          <p className={`text-xl ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Baga progress chesthu undi! 🚀
          </p>
        </div>

        {/* Profile Card */}
        <div className={`${
          isDark ? 'bg-gray-800' : 'bg-white'
        } rounded-3xl p-8 shadow-2xl border-2 ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        } mb-8 relative overflow-hidden`}>
          
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-40 h-40 bg-neon-purple rounded-full -translate-y-20 translate-x-20"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-neon-cyan rounded-full translate-y-16 -translate-x-16"></div>
          </div>

          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
              {/* Avatar Section */}
              <div className="text-center lg:text-left">
                <div className={`w-32 h-32 mx-auto lg:mx-0 rounded-full flex items-center justify-center text-6xl ${
                  isDark
                    ? 'bg-gradient-to-br from-neon-purple to-neon-cyan'
                    : 'bg-gradient-to-br from-primary-500 to-secondary-500'
                } shadow-2xl`}>
                  🧑‍💻
                </div>
                
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`mt-4 flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${
                    isDark
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit Profile</span>
                </button>
              </div>

              {/* User Info */}
              <div className="flex-1 text-center lg:text-left">
                <h2 className={`text-3xl font-bold mb-2 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {userInfo.name}
                </h2>
                
                <p className={`text-lg mb-4 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {userInfo.email}
                </p>

                {/* Level and XP */}
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
                  <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                    isDark
                      ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white'
                      : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white'
                  } font-bold`}>
                    <Star className="h-5 w-5" />
                    <span>Level {userInfo.level}</span>
                  </div>
                  
                  <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                    isDark ? 'bg-gray-700 text-neon-orange' : 'bg-accent-50 text-accent-600'
                  } font-bold`}>
                    <Zap className="h-5 w-5" />
                    <span>{userInfo.totalXP} XP</span>
                  </div>
                </div>

                {/* Progress to Next Level */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-sm font-medium ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Next Level Progress
                    </span>
                    <span className={`text-sm font-bold ${
                      isDark ? 'text-neon-cyan' : 'text-primary-600'
                    }`}>
                      {Math.round(getProgressToNextLevel())}%
                    </span>
                  </div>
                  <div className={`w-full h-3 ${
                    isDark ? 'bg-gray-700' : 'bg-gray-200'
                  } rounded-full overflow-hidden`}>
                    <div 
                      className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full transition-all duration-500"
                      style={{ width: `${getProgressToNextLevel()}%` }}
                    ></div>
                  </div>
                </div>

                {/* Motivational Message */}
                <div className={`p-4 rounded-2xl ${
                  isDark 
                    ? 'bg-gradient-to-r from-gray-700 to-gray-600 border border-neon-cyan'
                    : 'bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200'
                } text-center`}>
                  <p className={`font-medium ${
                    isDark ? 'text-neon-cyan' : 'text-primary-700'
                  }`}>
                    💡 {currentMessage}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className={`${
            isDark ? 'bg-gray-800' : 'bg-white'
          } rounded-2xl p-6 shadow-lg border-2 ${
            isDark ? 'border-gray-700' : 'border-gray-200'
          } text-center`}>
            <Calendar className={`h-8 w-8 mx-auto mb-3 ${
              isDark ? 'text-neon-orange' : 'text-accent-600'
            }`} />
            <div className={`text-2xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {userInfo.streak}
            </div>
            <div className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Day Streak
            </div>
          </div>

          <div className={`${
            isDark ? 'bg-gray-800' : 'bg-white'
          } rounded-2xl p-6 shadow-lg border-2 ${
            isDark ? 'border-gray-700' : 'border-gray-200'
          } text-center`}>
            <Target className={`h-8 w-8 mx-auto mb-3 ${
              isDark ? 'text-neon-cyan' : 'text-primary-600'
            }`} />
            <div className={`text-2xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {userInfo.completedLessons}
            </div>
            <div className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Lessons Done
            </div>
          </div>

          <div className={`${
            isDark ? 'bg-gray-800' : 'bg-white'
          } rounded-2xl p-6 shadow-lg border-2 ${
            isDark ? 'border-gray-700' : 'border-gray-200'
          } text-center`}>
            <Trophy className={`h-8 w-8 mx-auto mb-3 ${
              isDark ? 'text-neon-purple' : 'text-secondary-600'
            }`} />
            <div className={`text-2xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {userInfo.completedChallenges}
            </div>
            <div className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Challenges Won
            </div>
          </div>

          <div className={`${
            isDark ? 'bg-gray-800' : 'bg-white'
          } rounded-2xl p-6 shadow-lg border-2 ${
            isDark ? 'border-gray-700' : 'border-gray-200'
          } text-center`}>
            <Award className={`h-8 w-8 mx-auto mb-3 ${
              isDark ? 'text-neon-pink' : 'text-pink-600'
            }`} />
            <div className={`text-2xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {userInfo.earnedBadges.length}
            </div>
            <div className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Badges Earned
            </div>
          </div>
        </div>

        {/* Badges Section */}
        <div className={`${
          isDark ? 'bg-gray-800' : 'bg-white'
        } rounded-3xl p-8 shadow-xl border-2 ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <h3 className={`text-2xl font-bold mb-6 text-center ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Mee Badges Collection 🏆
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {BADGES.map((badge) => (
              <BadgeCard
                key={badge.id}
                badge={badge}
                earned={userInfo.earnedBadges.includes(badge.id)}
              />
            ))}
          </div>

          <div className="text-center mt-8">
            <p className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {userInfo.earnedBadges.length} of {BADGES.length} badges earned
            </p>
            <div className={`w-full h-2 ${
              isDark ? 'bg-gray-700' : 'bg-gray-200'
            } rounded-full mt-2 overflow-hidden`}>
              <div 
                className="h-full bg-gradient-to-r from-neon-orange to-neon-pink rounded-full transition-all duration-500"
                style={{ width: `${(userInfo.earnedBadges.length / BADGES.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;