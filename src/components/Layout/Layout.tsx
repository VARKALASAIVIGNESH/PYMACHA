import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import FloatingChatbot from './FloatingChatbot';
import { useTheme } from '../../contexts/ThemeContext';

const Layout: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 text-gray-900'
    }`}>
      <Navbar />
      <main className="relative">
        <Outlet />
      </main>
      <FloatingChatbot />
    </div>
  );
};

export default Layout;