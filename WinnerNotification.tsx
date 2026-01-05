import { Trophy, X, Phone, User, Smartphone } from 'lucide-react';
import { Winner } from '@/types/live';

interface WinnerNotificationProps {
  winners: Winner[];
  onClose: () => void;
}

export const WinnerNotification = ({ winners, onClose }: WinnerNotificationProps) => {
  if (winners.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Overlay com animação */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in-0"
        onClick={onClose}
      />
      
      {/* Modal do ganhador */}
      <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md w-full border-2 border-yellow-500/30 animate-in fade-in-0 zoom-in-95 duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-secondary hover:bg-muted transition-colors"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>

        <div className="p-8 text-center">
          {/* Ícone de troféu animado */}
          <div className="mb-6 animate-bounce">
            <Trophy className="w-20 h-20 text-yellow-500 mx-auto drop-shadow-lg" />
          </div>

          {/* Título */}
          <h2 className="text-3xl font-bold text-foreground mb-2">
            🎉 PARABÉNS! 🎉
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            {winners.length === 1 
              ? 'Temos um ganhador do iPhone!' 
              : `Temos ${winners.length} ganhadores do iPhone!`}
          </p>

          {/* Lista de ganhadores */}
          <div className="space-y-4 mb-6 max-h-[60vh] overflow-y-auto">
            {winners.map((winner, index) => (
              <div key={winner.id} className="bg-secondary rounded-xl p-6 space-y-4 border border-border/50">
                <div className="flex items-center gap-2 mb-3">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <span className="font-bold text-foreground">
                    Ganhador {winners.length > 1 ? `#${index + 1}` : ''}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-left">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Nome</p>
                    <p className="font-semibold text-foreground">{winner.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-left">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <Smartphone className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Celular/WhatsApp</p>
                    <p className="font-semibold text-foreground">{winner.phone}</p>
                  </div>
                </div>

                {winner.telephone && (
                  <div className="flex items-center gap-3 text-left">
                    <div className="p-2 bg-primary/20 rounded-lg">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">Telefone Fixo</p>
                      <p className="font-semibold text-foreground">{winner.telephone}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mensagem */}
          <div className="bg-primary/10 rounded-lg p-4 mb-6">
            <p className="text-sm text-foreground">
              {winners.length === 1 ? (
                <>
                  <strong>{winners[0].name}</strong> será contactado(a) em breve para receber o prêmio! 🍎
                </>
              ) : (
                <>
                  Os ganhadores serão contactados em breve para receber o prêmio! 🍎
                </>
              )}
            </p>
          </div>

          {/* Botão fechar */}
          <button
            onClick={onClose}
            className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

