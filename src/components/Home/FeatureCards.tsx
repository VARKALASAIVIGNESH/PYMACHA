import React from 'react';
import { Link } from 'react-router-dom';
import { Bot, BookOpen, Gamepad2, Zap, Heart, Star } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const FeatureCards: React.FC = () => {
  const { isDark } = useTheme();

  const features = [
    {
      icon: Bot,
      title: 'AI Chatbot',
      description: 'Doubts eppudaina adagandi! Mee personal Python tutor ready ga undi.',
      tagline: 'Em aina doubt unte adugu!',
      link: '/chatbot',
      gradient: 'from-neon-purple to-neon-pink',
      bgColor: isDark ? 'bg-gray-800' : 'bg-white',
    },
    {
      icon: BookOpen,
      title: 'PYMACHA Lessons',
      description: 'Python programming PYMACHA lo easy ga nerchukovali. Step by step!',
      tagline: 'Baga nerchukundam!',
      link: '/lessons',
      gradient: 'from-neon-cyan to-neon-teal',
      bgColor: isDark ? 'bg-gray-800' : 'bg-white',
    },
    {
      icon: Gamepad2,
      title: 'Code Challenges',
      description: 'Games aadadam, coding practice, badges gelavadame! Fun ga programming!',
      tagline: 'Aadi gelavali!',
      link: '/challenges',
      gradient: 'from-neon-orange to-accent-600',
      bgColor: isDark ? 'bg-gray-800' : 'bg-white',
    },
  ];

  return (
    <div className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-extrabold mb-6 ${
            isDark 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple'
              : 'text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600'
          }`}>
            Mee Coding Journey
          </h2>
          <p className={`text-xl md:text-2xl ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Python nerchukundam easy ga, fun ga, PYMACHA lo! 🎉
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="group block transform transition-all duration-300 hover:scale-105"
            >
              <div className={`relative h-full ${feature.bgColor} rounded-3xl p-8 shadow-xl border-2 ${
                isDark ? 'border-gray-700 hover:border-neon-cyan' : 'border-gray-200 hover:border-primary-300'
              } transition-all duration-300 overflow-hidden`}>
                
                {/* Background Gradient Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Floating Elements */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-neon-cyan/20 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-neon-orange/20 rounded-full animate-bounce"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className={`text-2xl font-bold mb-3 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className={`text-base mb-4 ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {feature.description}
                  </p>
                  
                  {/* Tagline */}
                  <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${
                    isDark ? 'bg-gray-700 text-neon-cyan' : 'bg-primary-50 text-primary-600'
                  } font-medium`}>
                    <Heart className="h-4 w-4" />
                    <span>{feature.tagline}</span>
                  </div>
                  
                  {/* Hover Effect */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${feature.gradient} flex items-center justify-center`}>
                      <Star className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className={`text-lg font-medium mb-4 ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Ready to start your Python journey?
          </p>
          <Link
            to="/profile"
            className={`inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${
              isDark
                ? 'bg-gradient-to-r from-gray-800 to-gray-700 text-neon-cyan border border-neon-cyan hover:shadow-lg'
                : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white hover:shadow-lg'
            }`}
          >
            <Zap className="h-5 w-5" />
            <span>Mee Profile Setup Cheyandi</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeatureCards;