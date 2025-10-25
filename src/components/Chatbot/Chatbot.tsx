import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Lightbulb, Code, Languages, Heart } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
// removed unused PYMACHA_PHRASES import
import ChatMessage from './ChatMessage';

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const Chatbot: React.FC = () => {
  const { isDark } = useTheme();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Namaste ra! Nenu mee AI coding friend! Python lo eni doubts aina adugu, explain chesthanu. Ready unnava? 🤖✨',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickActions = [
    { icon: Code, text: 'For loop enti ra?', action: 'explain-loops' },
    { icon: Lightbulb, text: 'Variables ela use cheyali?', action: 'explain-variables' },
    { icon: Languages, text: 'Functions magic chuppu!', action: 'explain-functions' },
  ];

  const GROQ_API_KEY = 'API KEY';
  const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

  const asksAboutFunctions = (text: string) => {
    const t = text.toLowerCase();
    return (
      t.includes('function') ||
      t.includes('functions') ||
      t.includes('function explain') ||
      t.includes('functions explain') ||
      t.includes('functions explain cheyu') ||
      t.includes('functions cheppu') ||
      t.includes('functions gurinchi')
    );
  };

  const asksAboutVariables = (text: string) => {
    const t = text.toLowerCase();
    return (
      t.includes('variable') || t.includes('variables') ||
      t.includes('initialize') || t.includes('declare') ||
      t.includes('assign') || t.includes('use cheyali')
    );
  };

  const isGreetingOrVague = (text: string) => {
    const t = text.toLowerCase().trim();
    if (!t) return true;
    const greetings = ['hi', 'hello', 'hey', 'namaste', 'namaskaram'];
    if (greetings.includes(t)) return true;
    return (
      t.length < 6 ||
      t.includes('doubt') ||
      t.includes('help') ||
      t.includes('em chestunavu') ||
      t === 'em' || t === 'em cheppu'
    );
  };

  const callGroq = async (userMessage: string): Promise<string> => {
    try {
      const system = `You are PYMACHA, a friendly Python tutor.

STYLE & LANGUAGE:
- Always respond in Tenglish (mix of Telugu + English) using romanized Telugu (no Telugu script), e.g., "miru cheppindi correct", "ela ante", "idini ila try cheyyandi".
- Keep it natural and concise; 10–40% Telugu words mixed into simple English sentences.
- Only switch to pure English if the user explicitly says "English only".

TASK:
- Understand Telugu, English, and Tenglish inputs like "EM chestunavu?", "variable ni ela initialize cheyali?".
- Answer Python doubts step-by-step with short, clear examples.
- Use Python code blocks when helpful.
- If the user is vague, ask exactly one clarifying question in Tenglish.
- Output only the helpful answer (no system messages).`;

      const functionsTemplate = `User is asking about Python functions. Reply in Tenglish with this exact structure:
1) Short friendly intro in Tenglish.
2) Simple explanation of what functions are in Python (one short paragraph).
3) Two code examples in Markdown:
   - Example 1: basic function with no return (like greeting) and calling it.
   - Example 2: function with arguments + return (like addition) and using the return value.
4) End with a short encouragement in Tenglish like "Idini try cheyyandi!" or "Meeru inka doubts adigandi!"`;

      const variablesTemplate = `User is asking about Python variables. Reply in Tenglish with this structure:
1) Tiny intro in Tenglish.
2) Explain variables in simple terms (one short paragraph).
3) Show two Markdown code blocks:
   - Simple assignment and print
   - Reassignment with different values and a tip about types being dynamic
4) One or two bullet points: naming rules, dynamic typing.
5) Close with a short Tenglish encouragement.`;

      const greetingTemplate = `User message is greeting/vague. Reply in one short Tenglish line:
- Friendly welcome + ask for the Python topic (variables, loops, functions, errors). Keep it under 25 words.`;

      const res = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages:
            isGreetingOrVague(userMessage)
              ? [
                  { role: 'system', content: system },
                  { role: 'system', content: greetingTemplate },
                  { role: 'user', content: userMessage }
                ]
              : asksAboutFunctions(userMessage)
                ? [
                    { role: 'system', content: system },
                    { role: 'system', content: functionsTemplate },
                    { role: 'user', content: userMessage }
                  ]
                : asksAboutVariables(userMessage)
                  ? [
                      { role: 'system', content: system },
                      { role: 'system', content: variablesTemplate },
                      { role: 'user', content: userMessage }
                    ]
                  : [
                      { role: 'system', content: system },
                      { role: 'user', content: userMessage }
                    ],
          temperature: 0.5,
          max_tokens: 700,
        }),
      });

      const data = await res.json();
      const content = data?.choices?.[0]?.message?.content?.trim();
      if (!content) throw new Error('No response');
      return content;
    } catch (e: any) {
      return 'Sorry ra, ippudu server busy undi. Konchem tharvatha try cheyava?';
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputMessage,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    const llmText = await callGroq(inputMessage);
    const botResponse: ChatMessage = {
      id: (Date.now() + 1).toString(),
      text: llmText,
      isUser: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, botResponse]);
    setIsTyping(false);
  };

  const handleQuickAction = (actionText: string) => {
    setInputMessage(actionText);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className={`text-4xl md:text-5xl font-extrabold mb-4 ${
            isDark 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-neon-orange to-neon-pink'
              : 'text-transparent bg-clip-text bg-gradient-to-r from-accent-600 to-red-600'
          }`}>
            AI Coding Assistant
          </h1>
          <p className={`text-xl ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Mee Coding Doubt ni Chepthanu! 🤖💬
          </p>
        </div>

        {/* Chat Container */}
        <div className={`${
          isDark ? 'bg-gray-800' : 'bg-white'
        } rounded-3xl shadow-2xl border-2 ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        } overflow-hidden`}>
          
          {/* Chat Header */}
          <div className={`px-6 py-4 ${
            isDark 
              ? 'bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700'
              : 'bg-gradient-to-r from-primary-50 to-secondary-50 border-b border-gray-200'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                isDark
                  ? 'bg-gradient-to-r from-neon-orange to-neon-pink'
                  : 'bg-gradient-to-r from-accent-500 to-red-500'
              }`}>
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className={`font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  PYMACHA Bot
                </h3>
                <p className={`text-sm ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {isTyping ? 'Typing...' : 'Online - Ready to help!'}
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isDark
                    ? 'bg-gradient-to-r from-neon-orange to-neon-pink'
                    : 'bg-gradient-to-r from-accent-500 to-red-500'
                }`}>
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div className={`px-4 py-3 rounded-2xl rounded-bl-sm ${
                  isDark
                    ? 'bg-gray-700 text-gray-300'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className={`px-6 py-4 ${
            isDark ? 'bg-gray-700' : 'bg-gray-50'
          } border-t ${
            isDark ? 'border-gray-600' : 'border-gray-200'
          }`}>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action.text)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                    isDark
                      ? 'bg-gray-600 text-gray-200 hover:bg-gray-500'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  <action.icon className="h-4 w-4" />
                  <span>{action.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className={`px-6 py-4 ${
            isDark ? 'bg-gray-900' : 'bg-white'
          } border-t ${
            isDark ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <div className="flex items-center space-x-3">
              <div className="flex-1 relative">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Doubt em undi ra? Adugu confidence ga..."
                  className={`w-full px-4 py-3 rounded-2xl resize-none focus:outline-none focus:ring-2 ${
                    isDark
                      ? 'bg-gray-800 text-white border border-gray-600 focus:ring-neon-cyan focus:border-neon-cyan'
                      : 'bg-gray-50 text-gray-900 border border-gray-300 focus:ring-primary-500 focus:border-primary-500'
                  } placeholder-gray-500`}
                  rows={1}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className={`p-3 rounded-2xl transition-all duration-300 ${
                  !inputMessage.trim() || isTyping
                    ? isDark
                      ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : isDark
                      ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white hover:scale-105'
                      : 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white hover:scale-105'
                } disabled:hover:scale-100`}
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Help Tips */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className={`h-5 w-5 ${
              isDark ? 'text-neon-pink' : 'text-red-500'
            }`} />
            <span className={`font-medium ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Pro Tips:
            </span>
          </div>
          <p className={`text-sm ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Code errors, syntax doubts, concept explanations - emi aina adugu! 
            Detailed examples istham step by step! 🚀
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;