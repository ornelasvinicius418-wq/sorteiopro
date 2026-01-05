import { ChatMessage as ChatMessageType } from '@/types/live';
import { Trophy, Phone, Smartphone } from 'lucide-react';

interface ChatMessageProps {
  message: ChatMessageType;
}

export const ChatMessageItem = ({ message }: ChatMessageProps) => {
  if (message.type === 'winner' && message.winnerData) {
    return (
      <div className="py-3 px-4 my-2 rounded-lg bg-gradient-to-r from-yellow-500/20 via-yellow-400/20 to-yellow-500/20 border-2 border-yellow-500/50 animate-fade-in relative overflow-hidden">
        {/* Efeito de brilho animado */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent animate-shimmer" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="w-5 h-5 text-yellow-500 animate-bounce" />
            <span className="text-yellow-500 font-bold text-sm">
              🎉 GANHADOR DO IPHONE! 🎉
            </span>
          </div>
          
          <div className="space-y-1.5">
            <p className="text-foreground font-bold text-sm">
              Nome: {message.winnerData.name}
            </p>
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-yellow-500" />
              <p className="text-foreground text-sm">
                Celular: {message.winnerData.phone}
              </p>
            </div>
            {message.winnerData.telephone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-yellow-500" />
                <p className="text-foreground text-sm">
                  Telefone: {message.winnerData.telephone}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-2 border-l-4 border-primary pl-3 animate-fade-in">
      <span className="text-primary font-semibold text-sm">
        {message.username}:
      </span>
      <p className="text-chat-foreground text-sm mt-0.5">
        {message.message}
      </p>
    </div>
  );
};
