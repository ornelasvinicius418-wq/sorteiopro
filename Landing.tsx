import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLiveStore } from '@/hooks/useLiveStore';
import { Gift, CheckCircle2 } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const { registerParticipant, raffleFormConfig } = useLiveStore();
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
    
    setTimeout(() => {
      registerParticipant({ 
        name, 
        phone
      });
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Redirecionar para a live após 2 segundos
      setTimeout(() => {
        navigate('/live');
      }, 2000);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-border/50">
          <div className="p-6">
            <div className="text-center mb-6">
              {raffleFormConfig.image ? (
                <div className="mb-6 -mx-6">
                  <img
                    src={raffleFormConfig.image}
                    alt={raffleFormConfig.title}
                    className="w-full h-64 sm:h-80 object-cover rounded-t-2xl shadow-lg"
                  />
                </div>
              ) : (
                <div className="w-20 h-20 bg-gradient-to-r from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Gift className="w-10 h-10 text-primary-foreground" />
                </div>
              )}
              <h1 className="text-3xl font-bold text-foreground mb-3">
                {raffleFormConfig.title} {raffleFormConfig.emoji || ''}
              </h1>
              <p className="text-base text-muted-foreground">
                {raffleFormConfig.description}
              </p>
            </div>

            {showSuccess ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-4 animate-bounce" />
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {raffleFormConfig.successTitle}
                </h2>
                <p className="text-muted-foreground mb-4">
                  {raffleFormConfig.successMessage}
                </p>
                <p className="text-sm text-muted-foreground">
                  Redirecionando para a live...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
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
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-base"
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
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-base"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !name || !phone}
                  className="w-full py-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                >
                  {isSubmitting ? 'Cadastrando...' : raffleFormConfig.buttonText}
                </button>

                {raffleFormConfig.consentText && (
                  <p className="text-xs text-center text-muted-foreground">
                    {raffleFormConfig.consentText}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;

