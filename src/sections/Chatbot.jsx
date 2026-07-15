import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoSend, IoChatbubbleEllipses, IoClose } from 'react-icons/io5';
import { sendMessageToGemini } from '../lib/gemini';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Hi! I'm your AI assistant. Ask me anything about the portfolio owner! 🚀" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  // Auto focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);
  
  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMessage = input;
    setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);
    
    // Scroll to bottom after sending
    setTimeout(scrollToBottom, 100);
    
    try {
      const response = await sendMessageToGemini(userMessage);
      setMessages(prev => [...prev, { type: 'bot', text: response }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { type: 'bot', text: "Sorry, I'm having trouble responding right now. Please try again later. 😅" }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  
  const suggestedQuestions = [
    "What are your skills?",
    "Show me your projects",
    "Contact information",
    "Work experience"
  ];
  
  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 glass p-4 rounded-full neon-border hover:scale-110 transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{ boxShadow: '0 0 20px rgba(0,242,254,0.3)' }}
      >
        <IoChatbubbleEllipses className="text-3xl text-accent" />
      </motion.button>
      
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed bottom-24 right-6 z-50"
            style={{ 
              width: 'min(90vw, 400px)',
              height: 'min(80vh, 600px)',
              minHeight: '500px',
              maxHeight: 'calc(100vh - 100px)'
            }}
          >
            <div className="glass-card rounded-2xl overflow-hidden shadow-2xl h-full flex flex-col">
              {/* Header - Fixed */}
              <div className="gradient-bg p-4 flex justify-between items-center flex-shrink-0">
                <div>
                  <h3 className="text-white font-bold">AI Assistant</h3>
                  <p className="text-white/80 text-xs">Powered by Gemini AI</p>
                </div>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="text-white hover:text-gray-200 transition-colors"
                >
                  <IoClose className="text-2xl" />
                </button>
              </div>
              
              {/* Messages Container - Scrollable */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ minHeight: 0 }}>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: msg.type === 'user' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] p-3 rounded-2xl ${
                      msg.type === 'user' 
                        ? 'gradient-bg text-white' 
                        : 'glass text-gray-200'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap break-words">{msg.text}</p>
                    </div>
                  </motion.div>
                ))}
                
                {/* Loading Indicator */}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="glass p-3 rounded-2xl">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-accent rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
              
              {/* Suggested Questions - Only show when few messages */}
              {messages.length <= 2 && (
                <div className="px-4 pb-3 flex-shrink-0 border-t border-gray-700/50">
                  <p className="text-gray-400 text-xs mb-2 mt-3">Suggested questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setInput(q);
                          setTimeout(() => inputRef.current?.focus(), 100);
                        }}
                        className="text-xs px-3 py-1.5 glass rounded-full text-accent hover:bg-accent/10 transition-all hover:scale-105"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Input Area - Fixed at bottom */}
              <div className="p-4 border-t border-gray-700 flex-shrink-0 bg-primary/50">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 glass px-4 py-2.5 rounded-full text-white placeholder-gray-400 focus:outline-none focus:neon-border transition-all text-sm"
                  />
                  <motion.button
                    onClick={handleSend}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="gradient-bg p-2.5 rounded-full flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading || !input.trim()}
                  >
                    <IoSend className="text-white text-lg" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;