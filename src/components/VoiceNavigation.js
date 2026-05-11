"use client";

import { useState, useRef, useEffect } from 'react';
import { useNavigationAgent } from '../hooks/useNavigationAgent';
import { Send, MessageCircle, X, Navigation } from 'lucide-react';

export default function ChatNavigation() {
  const [isClient, setIsClient] = useState(false);
  
  // Ensure we're on client side
  useEffect(() => {
    setIsClient(true);
  }, []);
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const messagesEndRef = useRef(null);
  
  const { agentResponse, sendCommandToAgent } = useNavigationAgent();

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // Add agent response to chat history
  useEffect(() => {
    if (agentResponse) {
      setChatHistory(prev => [...prev, { 
        type: 'agent', 
        message: agentResponse,
        timestamp: new Date().toLocaleTimeString()
      }]);
    }
  }, [agentResponse]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    // Add user message to chat
    const userMessage = {
      type: 'user',
      message: message.trim(),
      timestamp: new Date().toLocaleTimeString()
    };
    
    setChatHistory(prev => [...prev, userMessage]);
    
    // Send to agent
    await sendCommandToAgent(message.trim());
    
    // Clear input
    setMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setChatHistory([]);
  };

  if (!isClient) {
    // Return nothing on server side to prevent hydration errors
    return null;
  }

  if (!isOpen) {
    // Floating chat button
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-full shadow-xl z-50 transition-all hover:scale-110"
      >
        <MessageCircle size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-[#0A0A0B] border border-white/10 rounded-xl shadow-xl z-50 w-96 max-h-[500px] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Navigation size={20} className="text-indigo-400" />
          <h3 className="text-white font-semibold">AI Navigation</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearChat}
            className="text-gray-400 hover:text-white transition text-sm"
          >
            Clear
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white transition"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[300px]">
        {chatHistory.length === 0 ? (
          <div className="text-center text-gray-400 py-8">
            <Navigation size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">Ask me to navigate anywhere!</p>
            <p className="text-xs mt-1">Try: "take me to dashboard"</p>
          </div>
        ) : (
          chatHistory.map((chat, index) => (
            <div
              key={index}
              className={`flex ${chat.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg text-sm ${
                  chat.type === 'user'
                    ? 'bg-indigo-600 text-white'
                    : chat.message.includes('NAVIGATE:')
                    ? 'bg-green-600/20 border border-green-500/30 text-green-400'
                    : 'bg-white/10 text-gray-300'
                }`}
              >
                <div>{chat.message}</div>
                <div className="text-xs opacity-60 mt-1">{chat.timestamp}</div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-white/10">
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me to navigate... (e.g., 'take me to dashboard')"
            className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:bg-white/15 transition text-sm"
          />
          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-600 disabled:opacity-50 text-white p-2 rounded-lg transition"
          >
            <Send size={18} />
          </button>
        </div>
        <div className="text-xs text-gray-400 mt-2">
          💡 Try: "dashboard", "documents", "settings", "history"
        </div>
      </div>
    </div>
  );
}
