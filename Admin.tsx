import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLiveStore } from '@/hooks/useLiveStore';
import { AdminPanel } from '@/components/live/AdminPanel';
import { VideoPlayer } from '@/components/live/VideoPlayer';
import { LiveIndicator } from '@/components/live/LiveIndicator';
import { ChatBox } from '@/components/live/ChatBox';

const Admin = () => {
  const navigate = useNavigate();
  const {
    settings,
    messages,
    updateSettings,
    addMessage,
    fireSorteioComments,
    fireInteracaoComments,
    fireOffer,
    fireDonate,
    clearMessages,
    participants,
    selectWinners,
    getAllParticipants,
    reloadParticipants,
    scheduledComments,
    addScheduledComment,
    removeScheduledComment,
    clearScheduledComments,
    getCurrentLiveTime,
    startLiveTimer,
    resetLiveTimer,
    raffleFormConfig,
    updateRaffleFormConfig,
    winnerMessageConfig,
    updateWinnerMessageConfig,
  } = useLiveStore();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAdminAuthenticated') === 'true';
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [navigate]);

  // Recarregar participantes ao montar o componente e periodicamente
  useEffect(() => {
    // Recarregar imediatamente
    reloadParticipants();
    
    // Recarregar a cada 1 segundo para garantir sincronização (mais frequente)
    const interval = setInterval(() => {
      reloadParticipants();
    }, 1000);
    
    // Também escutar eventos customizados
    const handleParticipantRegistered = () => {
      reloadParticipants();
    };
    window.addEventListener('participantRegistered', handleParticipantRegistered);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('participantRegistered', handleParticipantRegistered);
    };
  }, [reloadParticipants]);

  const handleSendMessage = (message: string) => {
    addMessage({
      username: settings.userName,
      message,
      type: 'normal',
    });
  };

  const handleAddManualMessage = (username: string, message: string) => {
    addMessage({
      username,
      message,
      type: 'normal',
    });
  };

  const handleExportParticipants = () => {
    const allParticipants = getAllParticipants();
    const headers = ['Nome', 'Celular/WhatsApp', 'Data de Cadastro'];
    const rows = allParticipants.map(p => [
      p.name,
      p.phone,
      new Date(p.timestamp).toLocaleString('pt-BR'),
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `participantes-sorteio-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-lg mx-auto px-4 py-4 space-y-4 pb-32">
        <VideoPlayer
          videoUrl={settings.videoUrl}
          onVideoUrlChange={(url) => updateSettings({ videoUrl: url })}
          isAdmin={true}
        />

        <LiveIndicator
          isLive={settings.isLive}
          viewerCount={settings.viewerCount}
          startTime={settings.startTime}
          isAdmin={true}
          onViewerCountChange={(count) => updateSettings({ viewerCount: count })}
        />

        <ChatBox
          messages={messages}
          onSendMessage={handleSendMessage}
          userName={settings.userName}
        />
      </div>

      <AdminPanel
        onFireSorteio={fireSorteioComments}
        onFireInteracao={fireInteracaoComments}
        onFireOffer={fireOffer}
        onFireDonate={fireDonate}
        onClearMessages={clearMessages}
        onAddMessage={handleAddManualMessage}
        onSelectWinners={selectWinners}
        participants={participants}
        onExportParticipants={handleExportParticipants}
        scheduledComments={scheduledComments}
        onAddScheduledComment={addScheduledComment}
        onRemoveScheduledComment={removeScheduledComment}
        onClearScheduledComments={clearScheduledComments}
        currentLiveTime={getCurrentLiveTime()}
        onStartLiveTimer={startLiveTimer}
        onResetLiveTimer={resetLiveTimer}
        raffleFormConfig={raffleFormConfig}
        onUpdateRaffleFormConfig={updateRaffleFormConfig}
        winnerMessageConfig={winnerMessageConfig}
        onUpdateWinnerMessageConfig={updateWinnerMessageConfig}
      />
    </div>
  );
};

export default Admin;

