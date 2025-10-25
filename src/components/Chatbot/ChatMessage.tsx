import React from 'react';
import { Bot, User } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface ChatMessageProps {
  message: {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: Date;
  };
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const { isDark } = useTheme();

  return (
    <div className={`flex items-start space-x-3 mb-6 ${
      message.isUser ? 'flex-row-reverse space-x-reverse' : ''
    }`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
        message.isUser
          ? isDark
            ? 'bg-gradient-to-r from-neon-purple to-neon-cyan'
            : 'bg-gradient-to-r from-primary-500 to-secondary-500'
          : isDark
            ? 'bg-gradient-to-r from-neon-orange to-neon-pink'
            : 'bg-gradient-to-r from-accent-500 to-red-500'
      }`}>
        {message.isUser ? (
          <User className="h-5 w-5 text-white" />
        ) : (
          <Bot className="h-5 w-5 text-white" />
        )}
      </div>

      {/* Message Bubble */}
      <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
        message.isUser
          ? isDark
            ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white'
            : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white'
          : isDark
            ? 'bg-gray-800 text-gray-100 border border-gray-700'
            : 'bg-white text-gray-900 border border-gray-200 shadow-sm'
      } ${message.isUser ? 'rounded-br-sm' : 'rounded-bl-sm'}`}>
        <p className="text-sm leading-relaxed">{message.text}</p>
        <div className={`text-xs mt-2 ${
          message.isUser 
            ? 'text-gray-200' 
            : isDark 
              ? 'text-gray-400' 
              : 'text-gray-500'
        }`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;