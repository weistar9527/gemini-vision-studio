import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { streamChat } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatInterface: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);

    const newMessages = [...messages, { role: 'user', text: userMessage } as ChatMessage];
    setMessages(newMessages);
    setMessages(prev => [...prev, { role: 'model', text: '', isStreaming: true }]);

    try {
      const history = newMessages.slice(0, -1).map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      let fullResponse = '';
      
      await streamChat(userMessage, history, (chunk) => {
        fullResponse += chunk;
        setMessages(prev => {
          const updated = [...prev];
          const lastMsg = updated[updated.length - 1];
          if (lastMsg.role === 'model') {
            lastMsg.text = fullResponse;
          }
          return updated;
        });
      });
      
      setMessages(prev => {
          const updated = [...prev];
          const lastMsg = updated[updated.length - 1];
          lastMsg.isStreaming = false;
          return updated;
      });

    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'model', text: '抱歉，遇到了一些问题，请重试。' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto animate-slide-up">
      <div className="mb-6">
        <h2 className="text-4xl font-medium text-primary mb-2 tracking-tight">智能助手</h2>
        <p className="text-primary-dim font-light">与 Gemini 3 Pro 展开深度对话。</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-8 mb-8 pr-4 custom-scrollbar">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <Sparkles size={48} strokeWidth={1} className="mb-6 opacity-50" />
            <p className="text-lg font-light tracking-wide">How can I help you today?</p>
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-6 ${
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border ${
                msg.role === 'user' ? 'bg-black text-white border-black' : 'bg-white border-gray-200 text-black'
              }`}
            >
              {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
            </div>
            
            <div className={`max-w-[80%] pt-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
              <div className={`prose prose-lg max-w-none font-light leading-relaxed ${msg.role === 'user' ? 'text-black' : 'text-gray-600'}`}>
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
              {msg.isStreaming && (
                <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-black animate-pulse"/>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入消息..."
          className="w-full bg-transparent border-b border-gray-200 text-black py-4 pl-0 pr-14 focus:outline-none focus:border-black transition-all placeholder-gray-400 font-light text-lg"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? <Loader2 size={24} className="animate-spin" /> : <Send size={24} strokeWidth={1.5} />}
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;