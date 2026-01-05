import { useState } from 'react';
import {
  Settings,
  X,
  MessageSquare,
  Gift,
  Heart,
  Trash2,
  Users,
  Send,
  Image,
  Trophy,
  Download,
  Clock,
  Plus,
  Play,
  Square,
  LogOut,
} from 'lucide-react';
import { Offer, RaffleParticipant, ScheduledComment, RaffleFormConfig, WinnerMessageConfig } from '@/types/live';
import { useNavigate } from 'react-router-dom';

interface AdminPanelProps {
  onFireSorteio: (count: number) => void;
  onFireInteracao: (count: number) => void;
  onFireOffer: (offer: Omit<Offer, 'id' | 'isVisible'>) => void;
  onFireDonate: (donate?: { username?: string; amount?: string; message?: string }) => void;
  onClearMessages: () => void;
  onAddMessage: (username: string, message: string) => void;
  onSelectWinners: (participantIds: string[]) => void;
  participants: RaffleParticipant[];
  onExportParticipants: () => void;
  scheduledComments: ScheduledComment[];
  onAddScheduledComment: (comment: Omit<ScheduledComment, 'id' | 'sent' | 'createdAt'>) => void;
  onRemoveScheduledComment: (id: string) => void;
  onClearScheduledComments: () => void;
  currentLiveTime: number;
  onStartLiveTimer: () => void;
  onResetLiveTimer: () => void;
  raffleFormConfig: RaffleFormConfig;
  onUpdateRaffleFormConfig: (updates: Partial<RaffleFormConfig>) => void;
  winnerMessageConfig: WinnerMessageConfig;
  onUpdateWinnerMessageConfig: (updates: Partial<WinnerMessageConfig>) => void;
}

export const AdminPanel = ({
  onFireSorteio,
  onFireInteracao,
  onFireOffer,
  onFireDonate,
  onClearMessages,
  onAddMessage,
  onSelectWinners,
  participants,
  onExportParticipants,
  scheduledComments,
  onAddScheduledComment,
  onRemoveScheduledComment,
  onClearScheduledComments,
  currentLiveTime,
  onStartLiveTimer,
  onResetLiveTimer,
  raffleFormConfig,
  onUpdateRaffleFormConfig,
  winnerMessageConfig,
  onUpdateWinnerMessageConfig,
}: AdminPanelProps) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'comments' | 'offer' | 'donate' | 'manual' | 'raffle' | 'scheduled' | 'form' | 'winner'>('comments');
  
  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    navigate('/');
  };
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>([]);
  
  // Scheduled comments state
  const [scheduledUsername, setScheduledUsername] = useState('');
  const [scheduledMessage, setScheduledMessage] = useState('');
  const [scheduledMinutes, setScheduledMinutes] = useState('');
  const [scheduledSeconds, setScheduledSeconds] = useState('');
  
  // Comments state
  const [sorteioCount, setSorteioCount] = useState(5);
  const [interacaoCount, setInteracaoCount] = useState(5);
  
  // Offer state
  const [offerImage, setOfferImage] = useState('');
  const [offerTitle, setOfferTitle] = useState('');
  const [offerButton, setOfferButton] = useState('');
  const [offerLink, setOfferLink] = useState('');
  
  // Donate state
  const [donateName, setDonateName] = useState('');
  const [donateAmount, setDonateAmount] = useState('');
  const [donateMessage, setDonateMessage] = useState('');
  
  // Manual message state
  const [manualUsername, setManualUsername] = useState('');
  const [manualMessage, setManualMessage] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOfferImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFireOffer = () => {
    if (offerTitle && offerButton && offerLink) {
      onFireOffer({
        image: offerImage,
        title: offerTitle,
        buttonText: offerButton,
        buttonLink: offerLink,
      });
    }
  };

  const handleFireDonate = () => {
    onFireDonate({
      username: donateName || undefined,
      amount: donateAmount || undefined,
      message: donateMessage || undefined,
    });
  };

  const handleSendManualMessage = () => {
    if (manualUsername && manualMessage) {
      onAddMessage(manualUsername, manualMessage);
      setManualMessage('');
    }
  };


  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-glow flex items-center justify-center hover:scale-110 transition-transform"
      >
        <Settings className="w-6 h-6" />
      </button>

      {/* Panel */}
      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
          />
          
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl overflow-y-auto animate-fade-in border-l border-border">
            <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">Painel Admin</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                  title="Sair"
                >
                  <LogOut className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-border overflow-x-auto">
              {[
                { id: 'comments', icon: MessageSquare, label: 'Comentários' },
                { id: 'scheduled', icon: Clock, label: 'Agendados' },
                    { id: 'raffle', icon: Trophy, label: 'Sorteio' },
                    { id: 'form', icon: Settings, label: 'Formulário' },
                    { id: 'winner', icon: Trophy, label: 'Mensagem Ganhador' },
                { id: 'offer', icon: Gift, label: 'Oferta' },
                { id: 'donate', icon: Heart, label: 'Donate' },
                { id: 'manual', icon: Users, label: 'Manual' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex-1 py-3 px-2 flex flex-col items-center gap-1 transition-colors ${
                    activeTab === tab.id
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="text-xs">{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="p-4 space-y-4">
              {/* Comments Tab */}
              {activeTab === 'comments' && (
                <>
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Comentários de Sorteio</h3>
                    <p className="text-sm text-muted-foreground">
                      Dispara comentários de pessoas que "perderam" o sorteio
                    </p>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        value={sorteioCount}
                        onChange={(e) => setSorteioCount(parseInt(e.target.value) || 1)}
                        min={1}
                        max={15}
                        className="w-20 px-3 py-2 bg-input border border-border rounded-lg text-foreground"
                      />
                      <button
                        onClick={() => onFireSorteio(sorteioCount)}
                        className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                      >
                        Disparar
                      </button>
                    </div>
                  </div>

                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Animação para o Sorteio</h3>
                    <p className="text-sm text-muted-foreground">
                      Dispara comentários de animação para o sorteio
                    </p>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        value={interacaoCount}
                        onChange={(e) => setInteracaoCount(parseInt(e.target.value) || 1)}
                        min={1}
                        max={20}
                        className="w-20 px-3 py-2 bg-input border border-border rounded-lg text-foreground"
                      />
                      <button
                        onClick={() => onFireInteracao(interacaoCount)}
                        className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                      >
                        Disparar
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={onClearMessages}
                    className="w-full py-3 bg-destructive/20 text-destructive rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-destructive/30 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                    Limpar Chat
                  </button>
                </>
              )}

              {/* Scheduled Comments Tab */}
              {activeTab === 'scheduled' && (
                <div className="space-y-4">
                  {/* Timer da Live */}
                  <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg p-4 border border-primary/30">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground">Tempo da Live</h3>
                      <div className="flex gap-2">
                        <button
                          onClick={onStartLiveTimer}
                          className="px-3 py-1 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity flex items-center gap-1"
                        >
                          <Play className="w-4 h-4" />
                          Iniciar
                        </button>
                        <button
                          onClick={onResetLiveTimer}
                          className="px-3 py-1 bg-secondary text-foreground rounded-lg text-sm hover:bg-muted transition-colors flex items-center gap-1"
                        >
                          <Square className="w-4 h-4" />
                          Resetar
                        </button>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      {Math.floor(currentLiveTime / 60)}:{(currentLiveTime % 60).toString().padStart(2, '0')}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {scheduledComments.filter(c => !c.sent).length} comentários aguardando
                    </p>
                  </div>

                  {/* Formulário para adicionar comentário agendado */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Adicionar Comentário Agendado</h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Nome do Usuário *
                      </label>
                      <input
                        type="text"
                        value={scheduledUsername}
                        onChange={(e) => setScheduledUsername(e.target.value)}
                        placeholder="Nome do usuário"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mensagem *
                      </label>
                      <textarea
                        value={scheduledMessage}
                        onChange={(e) => setScheduledMessage(e.target.value)}
                        placeholder="Digite a mensagem"
                        rows={3}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Minutos *
                        </label>
                        <input
                          type="number"
                          value={scheduledMinutes}
                          onChange={(e) => setScheduledMinutes(e.target.value)}
                          placeholder="0"
                          min="0"
                          className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Segundos *
                        </label>
                        <input
                          type="number"
                          value={scheduledSeconds}
                          onChange={(e) => setScheduledSeconds(e.target.value)}
                          placeholder="0"
                          min="0"
                          max="59"
                          className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (scheduledUsername && scheduledMessage && (scheduledMinutes || scheduledSeconds)) {
                          const totalSeconds = (parseInt(scheduledMinutes) || 0) * 60 + (parseInt(scheduledSeconds) || 0);
                          onAddScheduledComment({
                            username: scheduledUsername,
                            message: scheduledMessage,
                            scheduledTime: totalSeconds,
                          });
                          setScheduledUsername('');
                          setScheduledMessage('');
                          setScheduledMinutes('');
                          setScheduledSeconds('');
                        }
                      }}
                      disabled={!scheduledUsername || !scheduledMessage || (!scheduledMinutes && !scheduledSeconds)}
                      className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-5 h-5" />
                      Agendar Comentário
                    </button>
                  </div>

                  {/* Lista de comentários agendados */}
                  <div className="bg-secondary rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-foreground">
                        Comentários Agendados ({scheduledComments.length})
                      </h3>
                      {scheduledComments.length > 0 && (
                        <button
                          onClick={onClearScheduledComments}
                          className="text-xs px-3 py-1 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30 transition-colors"
                        >
                          Limpar Todos
                        </button>
                      )}
                    </div>

                    {scheduledComments.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        Nenhum comentário agendado
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-[400px] overflow-y-auto">
                        {scheduledComments
                          .sort((a, b) => a.scheduledTime - b.scheduledTime)
                          .map((comment) => {
                            const minutes = Math.floor(comment.scheduledTime / 60);
                            const seconds = comment.scheduledTime % 60;
                            return (
                              <div
                                key={comment.id}
                                className={`p-3 rounded-lg border ${
                                  comment.sent
                                    ? 'bg-muted/50 border-muted opacity-60'
                                    : 'bg-card border-border'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="font-semibold text-foreground text-sm">
                                        {comment.username}
                                      </span>
                                      {comment.sent && (
                                        <span className="text-xs bg-green-500/20 text-green-500 px-2 py-0.5 rounded">
                                          Enviado
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-sm text-foreground mb-2">{comment.message}</p>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                      <Clock className="w-3 h-3" />
                                      <span>
                                        {minutes}:{seconds.toString().padStart(2, '0')}
                                      </span>
                                    </div>
                                  </div>
                                  {!comment.sent && (
                                    <button
                                      onClick={() => onRemoveScheduledComment(comment.id)}
                                      className="p-1 hover:bg-destructive/20 rounded text-destructive transition-colors"
                                    >
                                      <X className="w-4 h-4" />
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Offer Tab */}
              {activeTab === 'offer' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Imagem da Oferta
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="offer-image"
                      />
                      <label
                        htmlFor="offer-image"
                        className="flex items-center justify-center gap-2 w-full py-3 bg-secondary border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
                      >
                        <Image className="w-5 h-5 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {offerImage ? 'Imagem carregada' : 'Carregar imagem'}
                        </span>
                      </label>
                      {offerImage && (
                        <img
                          src={offerImage}
                          alt="Preview"
                          className="mt-2 w-20 h-20 object-cover rounded-lg"
                        />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Título da Oferta
                    </label>
                    <input
                      type="text"
                      value={offerTitle}
                      onChange={(e) => setOfferTitle(e.target.value)}
                      placeholder="Ex: Oferta Especial - 50% OFF"
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Texto do Botão
                    </label>
                    <input
                      type="text"
                      value={offerButton}
                      onChange={(e) => setOfferButton(e.target.value)}
                      placeholder="Ex: QUERO APROVEITAR"
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Link do Botão
                    </label>
                    <input
                      type="url"
                      value={offerLink}
                      onChange={(e) => setOfferLink(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                    />
                  </div>

                  <button
                    onClick={handleFireOffer}
                    disabled={!offerTitle || !offerButton || !offerLink}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Disparar Oferta
                  </button>
                </div>
              )}

              {/* Donate Tab */}
              {activeTab === 'donate' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nome (opcional)
                    </label>
                    <input
                      type="text"
                      value={donateName}
                      onChange={(e) => setDonateName(e.target.value)}
                      placeholder="Deixe vazio para nome aleatório"
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Valor (opcional)
                    </label>
                    <input
                      type="text"
                      value={donateAmount}
                      onChange={(e) => setDonateAmount(e.target.value)}
                      placeholder="Ex: R$ 50,00"
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Mensagem (opcional)
                    </label>
                    <textarea
                      value={donateMessage}
                      onChange={(e) => setDonateMessage(e.target.value)}
                      placeholder="Deixe vazio para mensagem aleatória"
                      rows={3}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground resize-none"
                    />
                  </div>

                  <button
                    onClick={handleFireDonate}
                    className="w-full py-3 bg-donate text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Disparar Donate
                  </button>
                </div>
              )}

              {/* Raffle Tab */}
              {activeTab === 'raffle' && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-yellow-500/20 to-primary/20 rounded-lg p-4 border-2 border-primary/30">
                    <div className="flex items-center gap-3 mb-4">
                      <Trophy className="w-8 h-8 text-yellow-500" />
                      <div>
                        <h3 className="font-bold text-foreground text-lg">Sorteio de iPhone</h3>
                        <p className="text-sm text-muted-foreground">
                          {participants.length} {participants.length === 1 ? 'participante' : 'participantes'} cadastrados
                        </p>
                        {selectedParticipants.length > 0 && (
                          <p className="text-sm text-primary font-semibold mt-1">
                            {selectedParticipants.length} {selectedParticipants.length === 1 ? 'selecionado' : 'selecionados'}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {participants.length === 0 ? (
                    <div className="bg-secondary rounded-lg p-8 text-center">
                      <p className="text-muted-foreground">Nenhum participante cadastrado ainda.</p>
                    </div>
                  ) : (
                    <>
                      <div className="bg-secondary rounded-lg p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-foreground">Selecionar Ganhadores</h3>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setSelectedParticipants(participants.map(p => p.id))}
                              className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors"
                            >
                              Selecionar Todos
                            </button>
                            <button
                              onClick={() => setSelectedParticipants([])}
                              className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-colors"
                            >
                              Limpar
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Selecione um ou mais participantes para serem os ganhadores
                        </p>
                      </div>

                      <div className="bg-secondary rounded-lg p-4 max-h-[400px] overflow-y-auto space-y-2">
                        {participants.map((participant) => (
                          <label
                            key={participant.id}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors border border-transparent hover:border-primary/20"
                          >
                            <input
                              type="checkbox"
                              checked={selectedParticipants.includes(participant.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedParticipants([...selectedParticipants, participant.id]);
                                } else {
                                  setSelectedParticipants(selectedParticipants.filter(id => id !== participant.id));
                                }
                              }}
                              className="mt-1 w-4 h-4 text-primary rounded focus:ring-primary"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-foreground">{participant.name}</p>
                              <p className="text-xs text-muted-foreground">Celular: {participant.phone}</p>
                            </div>
                          </label>
                        ))}
                      </div>

                      <button
                        onClick={() => {
                          if (selectedParticipants.length > 0) {
                            onSelectWinners(selectedParticipants);
                            setSelectedParticipants([]);
                          }
                        }}
                        disabled={selectedParticipants.length === 0}
                        className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
                      >
                        <Trophy className="w-6 h-6" />
                        Confirmar {selectedParticipants.length > 0 ? `${selectedParticipants.length} ` : ''}Ganhador{selectedParticipants.length !== 1 ? 'es' : ''}! 🍎
                      </button>

                      <div className="bg-secondary rounded-lg p-4 space-y-4">
                        <h3 className="font-semibold text-foreground">Exportar Dados</h3>
                        <p className="text-sm text-muted-foreground">
                          Exporte todos os participantes para remarketing
                        </p>
                        <button
                          onClick={onExportParticipants}
                          disabled={participants.length === 0}
                          className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                          <Download className="w-5 h-5" />
                          Exportar Participantes (CSV)
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Form Tab */}
              {activeTab === 'form' && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg p-4 border border-primary/30">
                    <h3 className="font-bold text-foreground text-lg mb-2">Configuração do Formulário</h3>
                    <p className="text-sm text-muted-foreground">
                      Personalize o formulário de sorteio
                    </p>
                  </div>

                  {/* Upload de Imagem */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Imagem do Sorteio</h3>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              onUpdateRaffleFormConfig({ image: reader.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden"
                        id="raffle-form-image"
                      />
                      <label
                        htmlFor="raffle-form-image"
                        className="flex flex-col items-center justify-center gap-2 w-full py-4 bg-input border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
                      >
                        <Image className="w-8 h-8 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {raffleFormConfig.image ? 'Trocar Imagem' : 'Adicionar Imagem'}
                        </span>
                      </label>
                      {raffleFormConfig.image && (
                        <div className="mt-4 relative">
                          <img
                            src={raffleFormConfig.image}
                            alt="Preview"
                            className="w-full max-w-xs mx-auto rounded-lg shadow-lg"
                          />
                          <button
                            onClick={() => onUpdateRaffleFormConfig({ image: '' })}
                            className="absolute top-2 right-2 p-2 bg-destructive text-white rounded-full hover:bg-destructive/80 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Título */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Título do Sorteio *
                      </label>
                      <input
                        type="text"
                        value={raffleFormConfig.title}
                        onChange={(e) => onUpdateRaffleFormConfig({ title: e.target.value })}
                        placeholder="Ex: Sorteio de iPhone!"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Emoji (opcional)
                      </label>
                      <input
                        type="text"
                        value={raffleFormConfig.emoji || ''}
                        onChange={(e) => onUpdateRaffleFormConfig({ emoji: e.target.value })}
                        placeholder="🍎"
                        maxLength={2}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground text-2xl text-center"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Descrição *
                      </label>
                      <textarea
                        value={raffleFormConfig.description}
                        onChange={(e) => onUpdateRaffleFormConfig({ description: e.target.value })}
                        placeholder="Ex: Preencha seus dados para garantir sua vaga no sorteio"
                        rows={2}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground resize-none"
                      />
                    </div>
                  </div>

                  {/* Botões e Textos */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Texto do Botão de Cadastro *
                      </label>
                      <input
                        type="text"
                        value={raffleFormConfig.buttonText}
                        onChange={(e) => onUpdateRaffleFormConfig({ buttonText: e.target.value })}
                        placeholder="Ex: Garantir Minha Vaga 🍀"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Texto do Botão Flutuante *
                      </label>
                      <input
                        type="text"
                        value={raffleFormConfig.floatingButtonText}
                        onChange={(e) => onUpdateRaffleFormConfig({ floatingButtonText: e.target.value })}
                        placeholder="Ex: Garantir Vaga no Sorteio"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>

                  {/* Mensagens de Sucesso */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Mensagens de Sucesso</h3>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Título de Sucesso *
                      </label>
                      <input
                        type="text"
                        value={raffleFormConfig.successTitle}
                        onChange={(e) => onUpdateRaffleFormConfig({ successTitle: e.target.value })}
                        placeholder="Ex: Cadastro realizado!"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mensagem de Sucesso *
                      </label>
                      <textarea
                        value={raffleFormConfig.successMessage}
                        onChange={(e) => onUpdateRaffleFormConfig({ successMessage: e.target.value })}
                        placeholder="Ex: Você está participando do sorteio. Boa sorte! 🍀"
                        rows={2}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground resize-none"
                      />
                    </div>
                  </div>

                  {/* Texto de Consentimento */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Texto de Consentimento (opcional)
                      </label>
                      <textarea
                        value={raffleFormConfig.consentText}
                        onChange={(e) => onUpdateRaffleFormConfig({ consentText: e.target.value })}
                        placeholder="Ex: Ao se cadastrar, você concorda em receber comunicações sobre o sorteio"
                        rows={2}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground resize-none"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Deixe vazio para não exibir o texto de consentimento
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Winner Message Config Tab */}
              {activeTab === 'winner' && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-yellow-500/20 to-primary/20 rounded-lg p-4 border-2 border-primary/30">
                    <h3 className="font-bold text-foreground text-lg mb-2">Configuração da Mensagem de Ganhador</h3>
                    <p className="text-sm text-muted-foreground">
                      Personalize a mensagem que aparece quando um ganhador é selecionado
                    </p>
                  </div>

                  {/* Chat Message */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Mensagem no Chat</h3>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mensagem do Chat *
                      </label>
                      <textarea
                        value={winnerMessageConfig.chatMessage}
                        onChange={(e) => onUpdateWinnerMessageConfig({ chatMessage: e.target.value })}
                        placeholder="Ex: Parabéns {name}! Você ganhou o iPhone!"
                        rows={2}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground resize-none"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Use {"{name}"} para incluir o nome do ganhador
                      </p>
                    </div>
                  </div>

                  {/* Banner Title */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Título do Banner</h3>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Título *
                      </label>
                      <input
                        type="text"
                        value={winnerMessageConfig.bannerTitle}
                        onChange={(e) => onUpdateWinnerMessageConfig({ bannerTitle: e.target.value })}
                        placeholder="Ex: 🎉 PARABÉNS! 🎉"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>

                  {/* Banner Message */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Mensagem Principal do Banner</h3>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mensagem Principal *
                      </label>
                      <input
                        type="text"
                        value={winnerMessageConfig.bannerMessage}
                        onChange={(e) => onUpdateWinnerMessageConfig({ bannerMessage: e.target.value })}
                        placeholder="Ex: Você ganhou o iPhone! 🍎📱"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>

                  {/* Banner Sub Message */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Mensagem Secundária do Banner</h3>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mensagem Secundária (opcional)
                      </label>
                      <textarea
                        value={winnerMessageConfig.bannerSubMessage || ''}
                        onChange={(e) => onUpdateWinnerMessageConfig({ bannerSubMessage: e.target.value })}
                        placeholder="Ex: Você será contactado em breve para receber seu prêmio!"
                        rows={2}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground resize-none"
                      />
                    </div>
                  </div>

                  {/* Purchase Button Config */}
                  <div className="bg-secondary rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Botão de Compra</h3>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={winnerMessageConfig.showPurchaseButton}
                        onChange={(e) => onUpdateWinnerMessageConfig({ showPurchaseButton: e.target.checked })}
                        className="w-5 h-5 text-primary rounded focus:ring-primary"
                      />
                      <label className="text-sm font-medium text-foreground">
                        Mostrar botão de compra no banner
                      </label>
                    </div>
                    {winnerMessageConfig.showPurchaseButton && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Texto do Botão *
                          </label>
                          <input
                            type="text"
                            value={winnerMessageConfig.purchaseButtonText}
                            onChange={(e) => onUpdateWinnerMessageConfig({ purchaseButtonText: e.target.value })}
                            placeholder="Ex: Comprar Agora"
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Link do Checkout *
                          </label>
                          <input
                            type="url"
                            value={winnerMessageConfig.purchaseButtonLink}
                            onChange={(e) => onUpdateWinnerMessageConfig({ purchaseButtonLink: e.target.value })}
                            placeholder="https://checkout.exemplo.com/..."
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            Link externo para o checkout de compra
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Manual Tab */}
              {activeTab === 'manual' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nome do Usuário
                    </label>
                    <input
                      type="text"
                      value={manualUsername}
                      onChange={(e) => setManualUsername(e.target.value)}
                      placeholder="Digite o nome"
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Mensagem
                    </label>
                    <textarea
                      value={manualMessage}
                      onChange={(e) => setManualMessage(e.target.value)}
                      placeholder="Digite a mensagem"
                      rows={3}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground resize-none"
                    />
                  </div>

                  <button
                    onClick={handleSendManualMessage}
                    disabled={!manualUsername || !manualMessage}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                    Enviar Mensagem
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};
