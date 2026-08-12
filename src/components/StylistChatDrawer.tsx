import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Send, 
  Sparkles, 
  RefreshCw, 
  Bot, 
  User, 
  MessageSquareText, 
  Shirt,
  Scissors
} from 'lucide-react';
import { ChatMessage } from '../types';

interface StylistChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProductModal: (productId: string) => void;
}

export const StylistChatDrawer: React.FC<StylistChatDrawerProps> = ({
  isOpen,
  onClose,
  onOpenProductModal
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'stylist',
      text: "Greetings. I am AURA, your personal male sartorial consultant. How can I assist with your wardrobe, dress codes, or color pairings today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "What shoes pair best with dark navy trousers?",
    "How should a suit jacket fit in the shoulders?",
    "Build a 5-piece smart casual capsule wardrobe under $700",
    "What to wear to a summer rooftop cocktail in London?"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const prompt = textToSend || inputPrompt;
    if (!prompt.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputPrompt('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/stylist-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages,
          userPrompt: prompt
        })
      });

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'stylist',
        text: data.reply || "I apologize, my sartorial database is temporarily recalculating. Please try again in a moment.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error('Stylist chat error:', err);
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'stylist',
          text: "Forgive me, I encountered a brief connection error. Please re-send your question.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-zinc-950/70 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-zinc-900 border-l border-zinc-800 shadow-2xl flex flex-col justify-between text-zinc-100">
          
          {/* Header */}
          <div className="p-4 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 text-zinc-950 font-black flex items-center justify-center shadow-md">
                <Sparkles className="w-5 h-5 fill-zinc-950" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-zinc-100">
                  AURA AI Personal Stylist
                </h3>
                <span className="text-[10px] text-amber-400 font-mono uppercase block">
                  Online • Sartorial Assistant
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="p-4 overflow-y-auto space-y-4 flex-1 bg-zinc-950/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 text-xs ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold ${
                    m.sender === 'user' 
                      ? 'bg-amber-500 text-zinc-950' 
                      : 'bg-zinc-800 text-amber-400'
                  }`}
                >
                  {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`max-w-[80%] space-y-1 ${m.sender === 'user' ? 'text-right' : ''}`}>
                  <div
                    className={`p-3.5 rounded-2xl leading-relaxed font-sans whitespace-pre-wrap ${
                      m.sender === 'user'
                        ? 'bg-amber-500 text-zinc-950 font-medium rounded-tr-none'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-tl-none shadow-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono block px-1">
                    {m.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 text-xs">
                <div className="w-7 h-7 rounded-lg bg-zinc-800 text-amber-400 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
                  <span>AURA is composing sartorial advice...</span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Prompt Chips */}
          <div className="p-3 bg-zinc-950/80 border-t border-zinc-800/80 space-y-1.5">
            <span className="text-[10px] font-mono text-zinc-500 uppercase block">
              Suggested Questions:
            </span>
            <div className="flex gap-1.5 overflow-x-auto pb-1 text-[11px] scrollbar-none">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(qp)}
                  className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 text-zinc-300 transition-colors whitespace-nowrap shrink-0"
                >
                  "{qp}"
                </button>
              ))}
            </div>
          </div>

          {/* Input Footer */}
          <div className="p-4 bg-zinc-950 border-t border-zinc-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                placeholder="Ask AURA about fit, color match, dress codes..."
                className="flex-1 p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs placeholder-zinc-500 focus:outline-none focus:border-amber-500"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !inputPrompt.trim()}
                className="p-3 bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-xl transition-all disabled:opacity-50 active:scale-95 shadow-md shadow-amber-500/20"
              >
                <Send className="w-4 h-4 fill-zinc-950" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};
