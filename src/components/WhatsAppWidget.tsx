/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';

interface WhatsAppWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenToggle: () => void;
}

export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({ isOpen, onClose, onOpenToggle }) => {
  const [messages, setMessages] = useState<Array<{ sender: 'concierge' | 'user'; text: string }>>([
    {
      sender: 'concierge',
      text: 'Good day! Welcome to Aether Dental Studio. How may our concierge team assist your dental inquiry today?'
    }
  ]);
  const [inputVal, setInputVal] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = inputVal;
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputVal('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'concierge',
          text: 'Thank you for your message. One of our senior patient coordinators will review your request and reply shortly. Would you like to schedule a private consultation?'
        }
      ]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={onOpenToggle}
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
          title="Chat with Concierge"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      </div>

      {/* Chat Drawer / Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-[#0c1017] border border-white/10 rounded-sm shadow-2xl flex flex-col overflow-hidden text-white">
          {/* Header */}
          <div className="bg-[#080b10] p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#25D366] animate-pulse" />
              <div>
                <h4 className="font-serif font-medium text-sm">Aether Concierge</h4>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Typically replies instantly</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white rounded">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="p-4 h-80 overflow-y-auto space-y-3 bg-[#0c1017] flex flex-col text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] p-3 rounded-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'ml-auto bg-[#c5a059] text-[#0c1017] font-medium'
                    : 'mr-auto bg-white/10 text-slate-200'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSend} className="p-3 bg-[#080b10] border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your question..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-grow bg-white/5 border border-white/10 rounded-sm px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a059]"
            />
            <button
              type="submit"
              className="p-2 bg-[#c5a059] hover:bg-[#d4af37] text-[#0c1017] rounded-sm transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
