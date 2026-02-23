import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, Loader2, StopCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Message } from '../types';
import { streamChatResponse } from '../services/geminiService';

export const ChatArea: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'model',
      text: "Hey there! I'm DevBot. Ready to code, debug, or just chat about the latest tech. What's on your mind?",
      timestamp: Date.now()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    const botMsgId = (Date.now() + 1).toString();
    const botMsg: Message = {
      id: botMsgId,
      role: 'model',
      text: '', // Start empty for streaming
      timestamp: Date.now(),
      isStreaming: true
    };

    setMessages(prev => [...prev, botMsg]);

    try {
      await streamChatResponse(messages, userMsg.text, (chunk) => {
        setMessages(prev => prev.map(msg => 
          msg.id === botMsgId 
            ? { ...msg, text: msg.text + chunk } 
            : msg
        ));
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsTyping(false);
      setMessages(prev => prev.map(msg => 
        msg.id === botMsgId 
          ? { ...msg, isStreaming: false } 
          : msg
      ));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-background relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-6 z-10">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex items-start gap-4 max-w-4xl mx-auto ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg ${
              msg.role === 'model' 
                ? 'bg-gradient-to-br from-primary to-purple-600' 
                : 'bg-surface-highlight'
            }`}>
              {msg.role === 'model' ? <Bot className="w-6 h-6 text-white" /> : <User className="w-6 h-6 text-secondary" />}
            </div>
            
            <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} max-w-[80%] lg:max-w-[70%]`}>
                <div className="flex items-center gap-2 mb-1 opacity-50 text-xs">
                    <span>{msg.role === 'model' ? 'DevBot' : 'You'}</span>
                    <span>•</span>
                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              <div className={`p-4 rounded-2xl shadow-md backdrop-blur-sm border ${
                msg.role === 'user' 
                  ? 'bg-primary/20 border-primary/30 text-white rounded-tr-sm' 
                  : 'bg-surface/80 border-border text-slate-200 rounded-tl-sm'
              }`}>
                {msg.role === 'model' ? (
                  <div className="prose prose-invert prose-sm max-w-none">
                    <ReactMarkdown
                      components={{
                        code({node, inline, className, children, ...props}: any) {
                          const match = /language-(\w+)/.exec(className || '')
                          return !inline && match ? (
                            <SyntaxHighlighter
                              {...props}
                              style={atomDark}
                              language={match[1]}
                              PreTag="div"
                            >
                              {String(children).replace(/\n$/, '')}
                            </SyntaxHighlighter>
                          ) : (
                            <code {...props} className={`${className} bg-surface px-1 py-0.5 rounded text-secondary font-mono text-sm`}>
                              {children}
                            </code>
                          )
                        }
                      }}
                    >
                      {msg.text}
                    </ReactMarkdown>
                    {msg.isStreaming && <span className="inline-block w-2 h-4 ml-1 bg-secondary animate-pulse" />}
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 lg:p-6 bg-surface/50 border-t border-border backdrop-blur-md z-20">
        <div className="max-w-4xl mx-auto relative">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything... (e.g., 'Explain React Server Components')"
            className="w-full bg-background border border-border rounded-xl pl-4 pr-14 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none shadow-inner font-mono text-sm h-[60px] max-h-[200px]"
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className="absolute right-3 top-3 p-2 bg-primary hover:bg-primary/80 disabled:bg-surface-highlight disabled:cursor-not-allowed rounded-lg text-white transition-all shadow-lg shadow-primary/20"
          >
            {isTyping ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </div>
        <div className="text-center mt-2 text-xs text-secondary flex justify-center items-center gap-2">
            <Sparkles className="w-3 h-3 text-yellow-500" />
            <span>Powered by Gemini 3.0 Flash Preview</span>
        </div>
      </div>
    </div>
  );
};