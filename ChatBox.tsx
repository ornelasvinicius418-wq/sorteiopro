import { useRef, useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { ChatMessage } from '@/types/live';
import { ChatMessageItem } from './ChatMessage';

interface ChatBoxProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  userName: string;
}

export const ChatBox = ({ messages, onSendMessage, userName }: ChatBoxProps) => {
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="bg-chat rounded-xl shadow-card overflow-hidden flex flex-col">
      <div className="py-3 px-4 border-b-2 border-primary">
        <h3 className="text-primary font-semibold text-center">Chat</h3>
      </div>
      
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto chat-scroll px-4 py-2 max-h-[300px] min-h-[200px]"
      >
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <p className="text-muted-foreground text-sm">Seja o primeiro a comentar!</p>
          </div>
        ) : (
          messages.map((msg) => (
            <ChatMessageItem key={msg.id} message={msg} />
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-3 border-t border-border/20">
        <div className="flex items-center gap-2 bg-white border border-border/30 rounded-full px-4 py-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Digite sua pergunta..."
            className="flex-1 bg-transparent text-chat-foreground placeholder:text-muted-foreground text-sm focus:outline-none"
          />
          <button
            type="submit"
            className="text-primary hover:text-primary/80 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};
