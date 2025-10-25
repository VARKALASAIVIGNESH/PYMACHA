import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, BookOpen, Gamepad2, User, Users,
  Sun, Moon, Menu, X, Code 
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';

const Navbar: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home', icon: Home, tooltip: 'Intiki vellaali?' },
    { path: '/lessons', label: 'Lessons', icon: BookOpen, tooltip: 'Lessons chuddama?' },
    { path: '/challenges', label: 'Challenges', icon: Gamepad2, tooltip: 'Games aaddama?' },
    { path: '/playwithme', label: 'Play With Me', icon: Users, tooltip: 'Students tho aaddama?' },
    { path: '/profile', label: 'Profile', icon: User, tooltip: 'Mee profile ikka!' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      isDark 
        ? 'bg-gray-900/95 border-gray-700' 
        : 'bg-white/95 border-gray-200'
    } backdrop-blur-md border-b-2`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <Code className="h-8 w-8 text-neon-purple animate-pulse" />
              <div className="h-4 w-4 text-neon-cyan absolute -top-1 -right-1 animate-bounce text-xs">⚡</div>
            </div>
            <span className={`text-xl font-bold bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent group-hover:scale-105 transition-transform`}>
              PYMACHA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative group px-4 py-2 rounded-xl transition-all duration-300 ${
                  isActive(item.path)
                    ? isDark
                      ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white shadow-lg'
                      : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                    : isDark
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                } hover:scale-105`}
                title={item.tooltip}
              >
                <div className="flex items-center space-x-2">
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
                {isActive(item.path) && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
                )}
              </Link>
            ))}
          </div>

          {/* Right Side - Theme Toggle and Auth */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                isDark
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              title={isDark ? 'Light mode ki maarchali?' : 'Dark mode ki maarchali?'}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Auth Buttons */}
            {user ? (
              <>
                <Link
                  to="/profile"
                  className={`hidden md:inline-flex px-3 py-2 rounded-lg text-sm font-medium ${
                    isDark ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  Hi, {user.name.split(' ')[0]}
                </Link>
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-neon-purple to-neon-cyan text-white`}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    isDark ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className={`px-3 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-neon-purple to-neon-cyan text-white`}
                >
                  Sign up
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-all duration-300 ${
                isDark
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden absolute top-16 left-0 right-0 ${
            isDark ? 'bg-gray-900' : 'bg-white'
          } border-t border-gray-200 dark:border-gray-700 shadow-lg`}>
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white'
                      : isDark
                        ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;