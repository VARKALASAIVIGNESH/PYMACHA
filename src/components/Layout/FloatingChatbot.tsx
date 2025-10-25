import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const FloatingChatbot: React.FC = () => {
  const { isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Namaste ra! Quick doubt aina adugu! 🤖',
      isUser: false,
      timestamp: new Date(),
    },
  ]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: message,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage('');

    // Simple bot response
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        text: 'Detailed help ki main chatbot page ki vellandi! 😊',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className={`group relative w-16 h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 ${
              isDark
                ? 'bg-gradient-to-r from-neon-purple to-neon-cyan'
                : 'bg-gradient-to-r from-primary-500 to-secondary-500'
            } flex items-center justify-center animate-bounce-slow`}
          >
            {/* Bot Avatar */}
            <div className="text-2xl">🤖</div>
            
            {/* Notification Dot */}
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-neon-orange rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </div>
            
            {/* Tooltip */}
            <div className={`absolute bottom-full right-0 mb-2 px-3 py-1 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap ${
              isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900 shadow-lg'
            }`}>
              Quick doubt adugu ra! 💬
            </div>
          </button>
        )}

        {/* Chat Window */}
        {isOpen && (
          <div className={`w-80 h-96 rounded-2xl shadow-2xl border-2 ${
            isDark 
              ? 'bg-gray-800 border-gray-700' 
              : 'bg-white border-gray-200'
          } flex flex-col overflow-hidden`}>
            
            {/* Chat Header */}
            <div className={`px-4 py-3 ${
              isDark 
                ? 'bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700'
                : 'bg-gradient-to-r from-primary-50 to-secondary-50 border-b border-gray-200'
            } flex items-center justify-between`}>
              <div className="flex items-center space-x-2">
                <div className="text-2xl">🤖</div>
                <div>
                  <h3 className={`font-bold text-sm ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    Quick Help Bot
                  </h3>
                  <p className={`text-xs ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Online - Ready!
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className={`p-1 rounded-lg transition-colors ${
                  isDark 
                    ? 'hover:bg-gray-700 text-gray-400' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    msg.isUser
                      ? isDark
                        ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white'
                        : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white'
                      : isDark
                        ? 'bg-gray-700 text-gray-100'
                        : 'bg-gray-100 text-gray-900'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className={`p-3 border-t ${
              isDark ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Quick doubt..."
                  className={`flex-1 px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 ${
                    isDark
                      ? 'bg-gray-700 text-white border border-gray-600 focus:ring-neon-cyan'
                      : 'bg-gray-50 text-gray-900 border border-gray-300 focus:ring-primary-500'
                  }`}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className={`p-2 rounded-lg transition-all ${
                    !message.trim()
                      ? 'opacity-50 cursor-not-allowed'
                      : isDark
                        ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white hover:scale-105'
                        : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white hover:scale-105'
                  }`}
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              
              {/* Quick Link */}
              <div className="mt-2 text-center">
                <a
                  href="/chatbot"
                  className={`text-xs ${
                    isDark ? 'text-neon-cyan hover:text-neon-purple' : 'text-primary-600 hover:text-secondary-600'
                  } transition-colors`}
                >
                  Detailed help ki main chatbot →
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default FloatingChatbot;