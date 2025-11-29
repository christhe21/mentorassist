import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User as UserIcon, AlertTriangle } from 'lucide-react';
import { Message, MessageSender } from '../types';
import { getRubberDuckResponse } from '../services/geminiService';

const RubberDuck: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello. I am the Automated Senior Engineer. Before you ask your mentor, you must explain your problem to me. I will not give you the answer, but I will help you find it. What are you stuck on?",
      sender: MessageSender.AI,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: MessageSender.User,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Prepare history string for context
    const history = messages.map(m => `${m.sender === MessageSender.User ? 'User' : 'Senior Dev'}: ${m.text}`);
    
    const responseText = await getRubberDuckResponse(history, userMsg.text);

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      text: responseText,
      sender: MessageSender.AI,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-slate-900 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="text-emerald-400" size={24} />
          <div>
            <h2 className="text-white font-semibold">The 15-Minute Rule Enforcer</h2>
            <p className="text-slate-400 text-xs">Prove you've tried before asking.</p>
          </div>
        </div>
        <div className="bg-amber-500/20 text-amber-300 text-xs px-2 py-1 rounded flex items-center gap-1">
          <AlertTriangle size={12} />
          <span>Strict Mode Active</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === MessageSender.User ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                msg.sender === MessageSender.User
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
              }`}
            >
              <div className="flex items-center gap-2 mb-1 opacity-70 text-xs">
                 {msg.sender === MessageSender.User ? <UserIcon size={10} /> : <Bot size={10} />}
                 <span>{msg.sender === MessageSender.User ? 'You' : 'Senior Bot'}</span>
              </div>
              <div className="whitespace-pre-wrap text-sm">{msg.text}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-slate-200 rounded-lg p-3 text-slate-500 text-sm">
              Analyzing your effort...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Explain the problem and what you've tried..."
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white p-2 rounded-lg transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-center text-xs text-slate-400 mt-2">
          Tip: Don't just say "it doesn't work". Post the error and your hypothesis.
        </p>
      </div>
    </div>
  );
};

export default RubberDuck;