import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLiveStore } from '@/hooks/useLiveStore';
import { VideoPlayer } from '@/components/live/VideoPlayer';
import { LiveIndicator } from '@/components/live/LiveIndicator';
import { ChatBox } from '@/components/live/ChatBox';
import { OfferBanner } from '@/components/live/OfferBanner';
import { DonateNotification } from '@/components/live/DonateNotification';
import { UserGreeting } from '@/components/live/UserGreeting';
import { WinnerNotification } from '@/components/live/WinnerNotification';
import { WinnerBanner } from '@/components/live/WinnerBanner';
import { SecurityFooter } from '@/components/live/SecurityFooter';

const Live = () => {
  const navigate = useNavigate();
  const {
    settings,
    messages,
    currentOffer,
    activeDonate,
    currentWinners,
    isUserRegistered,
    isCurrentUserWinner,
    currentUserWinner,
    currentUserParticipant,
    winnerMessageConfig,
    updateSettings,
    addMessage,
    hideOffer,
    simulateViewers,
    closeWinners,
  } = useLiveStore();

  // Atualizar nome do usuário se houver participante cadastrado (com prioridade)
  useEffect(() => {
    if (currentUserParticipant && currentUserParticipant.name) {
      // SEMPRE atualizar o nome, forçando atualização
      if (settings.userName !== currentUserParticipant.name) {
        updateSettings({ userName: currentUserParticipant.name });
      }
    }
  }, [currentUserParticipant, updateSettings]);

  // Verificar e atualizar userParticipantId do localStorage
  useEffect(() => {
    const savedId = localStorage.getItem('userParticipantId');
    if (savedId && !isUserRegistered) {
      // Forçar recarregamento se houver ID salvo mas não estiver registrado
      window.location.reload();
    }
  }, [isUserRegistered]);

  // Verificar se usuário está cadastrado, se não, redirecionar
  useEffect(() => {
    if (!isUserRegistered) {
      navigate('/');
    }
  }, [isUserRegistered, navigate]);

  // Sincronizar ganhadores e mensagens em tempo real
  useEffect(() => {
    let lastTimestamp = localStorage.getItem('winnersSelectedTimestamp');
    
    const checkForUpdates = () => {
      const currentTimestamp = localStorage.getItem('winnersSelectedTimestamp');
      const saved = localStorage.getItem('currentWinners');
      
      // Se o timestamp mudou, há novos ganhadores
      if (currentTimestamp !== lastTimestamp && saved) {
        try {
          const winners = JSON.parse(saved).map((w: any) => ({
            ...w,
            timestamp: new Date(w.timestamp),
            raffleDate: new Date(w.raffleDate),
          }));
          
          // Verificar se o usuário atual é ganhador
          const savedId = localStorage.getItem('userParticipantId');
          const currentUserIsWinner = savedId && winners.some((w: Winner) => w.id === savedId);
          
          if (currentUserIsWinner && !isCurrentUserWinner) {
            // Recarregar página para mostrar banner e mensagem
            window.location.reload();
          }
          
          lastTimestamp = currentTimestamp;
        } catch (error) {
          console.error('Erro ao verificar ganhadores:', error);
        }
      }
    };

    // Verificar a cada 300ms para tempo real mais rápido
    const interval = setInterval(checkForUpdates, 300);
    
    const handleWinnersSelected = () => {
      checkForUpdates();
    };

    window.addEventListener('winnersSelected', handleWinnersSelected);
    window.addEventListener('storage', checkForUpdates); // Escutar mudanças no localStorage de outras abas
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('winnersSelected', handleWinnersSelected);
      window.removeEventListener('storage', checkForUpdates);
    };
  }, [isCurrentUserWinner]);

  // Simulate viewer count changes
  useEffect(() => {
    const interval = setInterval(simulateViewers, 10000);
    return () => clearInterval(interval);
  }, [simulateViewers]);

  const isAdmin = false; // Usuários comuns não são admin

  const handleSendMessage = (message: string) => {
    addMessage({
      username: settings.userName,
      message,
      type: 'normal',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Donate notification */}
      <DonateNotification donate={activeDonate} />

      {/* Main content */}
      <div className="max-w-lg mx-auto px-4 py-4 space-y-4 pb-32">
        {/* User greeting */}
        <UserGreeting
          userName={settings.userName}
          isAdmin={isAdmin}
          onUserNameChange={(name) => updateSettings({ userName: name })}
        />

        {/* Video player */}
        <VideoPlayer
          videoUrl={settings.videoUrl}
          onVideoUrlChange={(url) => updateSettings({ videoUrl: url })}
          isAdmin={isAdmin}
        />

        {/* Live indicator */}
        <LiveIndicator
          isLive={settings.isLive}
          viewerCount={settings.viewerCount}
          startTime={settings.startTime}
          isAdmin={isAdmin}
          onViewerCountChange={(count) => updateSettings({ viewerCount: count })}
        />

        {/* Chat box */}
        <ChatBox
          messages={messages}
          onSendMessage={handleSendMessage}
          userName={settings.userName}
        />

        {/* Security Footer */}
        <SecurityFooter />
      </div>

      {/* Offer banner */}
      <OfferBanner offer={currentOffer} onClose={hideOffer} />

      {/* Winner banner - aparece apenas para o ganhador */}
      {isCurrentUserWinner && currentUserWinner && (
        <WinnerBanner 
          winner={currentUserWinner}
          config={winnerMessageConfig}
          onClose={closeWinners}
        />
      )}

      {/* Winner notification - apenas para admin */}
      {false && (
        <WinnerNotification 
          winners={currentWinners}
          onClose={closeWinners}
        />
      )}
    </div>
  );
};

export default Live;

