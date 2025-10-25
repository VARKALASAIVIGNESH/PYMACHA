import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Zap, Sparkles, ArrowRight } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const HeroSection: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div className="relative overflow-hidden py-20 lg:py-32">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-neon-purple/20 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-neon-cyan/20 rounded-full animate-bounce-slow"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-neon-orange/20 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-40 right-10 w-12 h-12 bg-neon-pink/20 rounded-full animate-wiggle"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Heading */}
        <div className="mb-8">
          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 ${
            isDark 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-orange'
              : 'text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600'
          }`}>
            Mee Coding Yatra
            <br />
            <span className="text-3xl md:text-5xl lg:text-6xl">Ikkade Modhalu!</span>
          </h1>
          
          <p className={`text-xl md:text-2xl lg:text-3xl font-bold mb-4 ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Python nerchukundam, maaripodham! 🐍✨
          </p>
          
          <p className={`text-lg md:text-xl max-w-3xl mx-auto ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            PYMACHA tho Python programming nerchukovali ankuntunava? AI chatbot tho doubts clear cheyyadam, 
            games aadadam, badges gelavadame! Ready unnava?
          </p>
        </div>

        {/* Hero Illustration */}
        <div className="mb-12 relative">
          <div className={`w-64 h-64 mx-auto rounded-full ${
            isDark 
              ? 'bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl' 
              : 'bg-gradient-to-br from-white to-gray-100 shadow-2xl'
          } flex items-center justify-center relative overflow-hidden`}>
            {/* Animated Code Symbols */}
            <div className="absolute inset-0 opacity-20">
              <Code className="absolute top-8 left-8 h-8 w-8 text-neon-purple animate-pulse" />
              <Zap className="absolute top-12 right-12 h-6 w-6 text-neon-cyan animate-bounce" />
              <Sparkles className="absolute bottom-16 left-16 h-7 w-7 text-neon-orange animate-spin" />
              <div className="absolute bottom-8 right-8 text-4xl animate-wiggle">🐍</div>
            </div>
            
            {/* Main Bot Character */}
            <div className="text-8xl animate-float">🤖</div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-neon-cyan rounded-full animate-bounce flex items-center justify-center text-white font-bold text-sm">
              AI
            </div>
            <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-neon-orange rounded-full animate-pulse flex items-center justify-center text-white font-bold text-xs">
              PY
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Link
            to="/lessons"
            className={`group px-8 py-4 rounded-2xl text-xl font-bold transition-all duration-300 transform hover:scale-105 ${
              isDark
                ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white shadow-lg hover:shadow-neon-purple/25'
                : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg hover:shadow-primary-500/25'
            } hover:shadow-2xl`}
          >
            <span className="flex items-center space-x-2">
              <span>Start Learning</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
          
          <Link
            to="/chatbot"
            className={`group px-8 py-4 rounded-2xl text-xl font-bold transition-all duration-300 transform hover:scale-105 ${
              isDark
                ? 'bg-gray-800 hover:bg-gray-700 text-neon-cyan border-2 border-neon-cyan'
                : 'bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-500'
            } shadow-lg hover:shadow-2xl`}
          >
            <span className="flex items-center space-x-2">
              <span>AI tho Matlaadu</span>
              <div className="text-2xl">💬</div>
            </span>
          </Link>
        </div>

        {/* Fun Tagline */}
        <p className={`text-lg font-medium ${
          isDark ? 'text-neon-cyan' : 'text-primary-600'
        }`}>
          Nuvvu kooda coder avaali! 🚀
        </p>
      </div>
    </div>
  );
};

export default HeroSection;