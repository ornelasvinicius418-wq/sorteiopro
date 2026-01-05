import { useState, useEffect } from 'react';
import { Download, X, Smartphone } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const InstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Verificar se já está instalado
    const isStandaloneMode = window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;
    setIsStandalone(isStandaloneMode);

    // Detectar iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(iOS);

    // Listener para o evento beforeinstallprompt (Android/Chrome)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Mostrar prompt após 3 segundos
      setTimeout(() => {
        if (!isStandaloneMode) {
          setShowPrompt(true);
        }
      }, 3000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Verificar se já foi instalado anteriormente
    const installPromptShown = localStorage.getItem('installPromptShown');
    if (installPromptShown === 'true' && !isStandaloneMode) {
      // Mostrar novamente após 24 horas
      const lastShown = localStorage.getItem('installPromptLastShown');
      if (lastShown) {
        const hoursSinceLastShown = (Date.now() - parseInt(lastShown)) / (1000 * 60 * 60);
        if (hoursSinceLastShown >= 24) {
          setShowPrompt(true);
        }
      } else {
        setShowPrompt(true);
      }
    } else if (!installPromptShown && !isStandaloneMode) {
      // Primeira vez - mostrar após delay
      setTimeout(() => {
        setShowPrompt(true);
      }, 5000);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      // Android/Chrome
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        setShowPrompt(false);
        localStorage.setItem('installPromptShown', 'true');
        localStorage.setItem('installPromptLastShown', Date.now().toString());
      }
      
      setDeferredPrompt(null);
    } else if (isIOS) {
      // iOS - mostrar instruções
      setShowPrompt(false);
      // Abrir modal com instruções iOS
      alert('Para instalar no iOS:\n\n1. Toque no botão de compartilhar (□↑)\n2. Role para baixo e toque em "Adicionar à Tela de Início"\n3. Toque em "Adicionar"');
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('installPromptShown', 'true');
    localStorage.setItem('installPromptLastShown', Date.now().toString());
  };

  if (isStandalone || !showPrompt) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto animate-in slide-in-from-bottom-4 duration-300">
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl p-4 shadow-2xl border-2 border-primary/50">
        <button
          onClick={handleDismiss}
          className="absolute top-2 right-2 p-1 rounded-full hover:bg-primary-foreground/20 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3 pr-6">
          <div className="p-2 bg-primary-foreground/20 rounded-lg">
            <Smartphone className="w-6 h-6" />
          </div>
          
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1">
              Instale o SorteioPro
            </h3>
            <p className="text-sm opacity-90 mb-3">
              Instale nosso app para uma experiência melhor! Acesso rápido, notificações e muito mais.
            </p>
            
            <button
              onClick={handleInstallClick}
              className="w-full py-2.5 bg-primary-foreground text-primary font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              {isIOS ? 'Instruções de Instalação' : 'Instalar Agora'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

