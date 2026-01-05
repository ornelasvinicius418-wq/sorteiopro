import { useEffect } from 'react';
import { useLiveStore } from '@/hooks/useLiveStore';
import { VideoPlayer } from '@/components/live/VideoPlayer';
import { LiveIndicator } from '@/components/live/LiveIndicator';
import { ChatBox } from '@/components/live/ChatBox';
import { OfferBanner } from '@/components/live/OfferBanner';
import { DonateNotification } from '@/components/live/DonateNotification';
import { AdminPanel } from '@/components/live/AdminPanel';
import { UserGreeting } from '@/components/live/UserGreeting';
import { RaffleForm } from '@/components/live/RaffleForm';
import { WinnerNotification } from '@/components/live/WinnerNotification';
import { SecurityFooter } from '@/components/live/SecurityFooter';
import { InstallPrompt } from '@/components/live/InstallPrompt';

const Index = () => {
  const {
    settings,
    messages,
    currentOffer,
    activeDonate,
    currentWinners,
    isUserRegistered,
    participants,
    updateSettings,
    addMessage,
    fireSorteioComments,
    fireInteracaoComments,
    fireOffer,
    hideOffer,
    fireDonate,
    clearMessages,
    simulateViewers,
    registerParticipant,
    closeWinners,
    selectWinners,
    getAllParticipants,
    scheduledComments,
    addScheduledComment,
    removeScheduledComment,
    clearScheduledComments,
    getCurrentLiveTime,
    startLiveTimer,
    resetLiveTimer,
    raffleFormConfig,
    updateRaffleFormConfig,
  } = useLiveStore();

  // Simulate viewer count changes
  useEffect(() => {
    const interval = setInterval(simulateViewers, 10000);
    return () => clearInterval(interval);
  }, [simulateViewers]);

  // Admin mode is always on for this demo
  const isAdmin = true;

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
    
    // Criar CSV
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
    
    // Criar blob e download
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

      {/* Raffle form */}
      <RaffleForm 
        onRegister={registerParticipant}
        isRegistered={isUserRegistered}
        config={raffleFormConfig}
      />

      {/* Winner notification */}
      <WinnerNotification 
        winners={currentWinners}
        onClose={closeWinners}
      />

      {/* Install Prompt */}
      <InstallPrompt />

      {/* Admin panel */}
      {isAdmin && (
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
        />
      )}
    </div>
  );
};

export default Index;
