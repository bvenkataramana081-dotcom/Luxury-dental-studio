/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, User } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

export const GeminiChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Welcome to Aether Dental Atelier. I am your AI Dental Concierge. How may I assist your smile transformation journey today?',
    },
  ]);
  const [inputVal, setInputVal] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim() || loading) return;

    const userMessage: Message = { role: 'user', text };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    if (!textToSend) setInputVal('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: newMessages.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.text }],
          })),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.text }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: data.error || 'I apologize, but I am currently unable to process your request.' },
        ]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Network connection issue. Please check your connection and try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    'Tell me about porcelain veneers',
    'How do dental implants work?',
    'What sedation options do you offer?',
  ];

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-[#c5a059] hover:bg-[#d4af37] text-[#0c1017] rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 font-bold"
          title="Aether AI Concierge"
        >
          <Bot className="w-7 h-7" />
        </button>
      </div>

      {/* Chat Dialog / Window */}
      {isOpen && (
        <div className="fixed bottom-24 left-6 z-50 w-80 sm:w-96 bg-[#0c1017] border border-white/10 rounded-sm shadow-2xl flex flex-col overflow-hidden text-white h-[500px]">
          {/* Header */}
          <div className="bg-[#080b10] p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded bg-[#c5a059]/10 text-[#c5a059]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif font-medium text-sm">Aether AI Concierge</h4>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Powered by Gemini AI</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1.5 text-slate-400 hover:text-white rounded">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Thread */}
          <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-[#0c1017] text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-[#c5a059]/10 text-[#c5a059] flex items-center justify-center shrink-0 border border-[#c5a059]/30">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#c5a059] text-[#0c1017] font-medium'
                      : 'bg-white/10 text-slate-200'
                  }`}
                >
                  {m.text}
                </div>
                {m.role === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-3 items-center text-slate-400 text-xs italic">
                <div className="w-7 h-7 rounded-full bg-[#c5a059]/10 text-[#c5a059] flex items-center justify-center shrink-0 animate-pulse">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span>Aether AI is formulating response...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 2 && (
            <div className="px-3 py-2 bg-[#080b10]/50 border-t border-white/5 flex flex-wrap gap-1.5">
              {quickPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(prompt)}
                  className="text-[10px] px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-[#080b10] border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about procedures, veneers..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-grow bg-white/5 border border-white/10 rounded-sm px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a059]"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2 bg-[#c5a059] hover:bg-[#d4af37] text-[#0c1017] rounded-sm transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
