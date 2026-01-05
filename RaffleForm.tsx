import { useState } from 'react';
import { Gift, X, CheckCircle2 } from 'lucide-react';
import { RaffleFormConfig } from '@/types/live';

interface RaffleFormProps {
  onRegister: (data: { name: string; phone: string }) => void;
  isRegistered: boolean;
  config: RaffleFormConfig;
}

export const RaffleForm = ({ onRegister, isRegistered, config }: RaffleFormProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !phone) {
      return;
    }

    setIsSubmitting(true);
    
    // Simula um pequeno delay para parecer mais real
    setTimeout(() => {
      onRegister({ 
        name, 
        phone
      });
      setIsSubmitting(false);
      setShowSuccess(true);
      setName('');
      setPhone('');
      
      setTimeout(() => {
        setShowSuccess(false);
        setIsOpen(false);
      }, 2000);
    }, 500);
  };

  if (isRegistered) {
    return (
      <div className="fixed bottom-20 left-4 right-4 z-40 max-w-sm mx-auto">
        <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-xl p-4 shadow-lg flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-sm">{config.successTitle}</p>
            <p className="text-xs opacity-90">{config.successMessage}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Botão flutuante */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-40 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-full shadow-lg px-6 py-3 flex items-center gap-2 hover:scale-105 transition-transform font-semibold"
      >
        <Gift className="w-5 h-5" />
        <span>{config.floatingButtonText}</span>
      </button>

      {/* Modal do formulário */}
      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
          />
          
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md w-full animate-in fade-in-0 zoom-in-95 duration-200 border border-border/50">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-secondary hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>

              <div className="p-6">
                <div className="text-center mb-6">
                  {config.image ? (
                    <div className="mb-4">
                      <img
                        src={config.image}
                        alt={config.title}
                        className="w-32 h-32 object-cover rounded-xl mx-auto shadow-lg"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Gift className="w-8 h-8 text-primary-foreground" />
                    </div>
                  )}
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {config.title} {config.emoji || ''}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {config.description}
                  </p>
                </div>

                {showSuccess ? (
                  <div className="text-center py-8">
                    <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {config.successTitle}
                    </h3>
                    <p className="text-muted-foreground">
                      {config.successMessage}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Seu nome completo"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        WhatsApp/Celular *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        placeholder="(00) 00000-0000"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting || !name || !phone}
                      className="w-full py-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Cadastrando...' : config.buttonText}
                    </button>

                    {config.consentText && (
                      <p className="text-xs text-center text-muted-foreground">
                        {config.consentText}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

