import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { ChatBot } from './ChatBot';

export const ChatBotTrigger: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
          isOpen 
            ? 'bg-slate-600 hover:bg-slate-700' 
            : 'bg-amber-500 hover:bg-amber-600 animate-pulse'
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Chat notification badge */}
      {!isOpen && (
        <div className="fixed bottom-20 right-6 z-30 bg-white rounded-lg shadow-lg p-3 max-w-xs border border-slate-200 animate-bounce">
          <div className="flex items-start space-x-2">
            <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">Need help?</p>
              <p className="text-xs text-slate-600">Chat with TrotBot for instant assistance!</p>
            </div>
          </div>
          <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r border-b border-slate-200 transform rotate-45"></div>
        </div>
      )}

      {/* ChatBot Component */}
      <ChatBot isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};