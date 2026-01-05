import { useState, useCallback, useEffect, useRef } from 'react';
import { ChatMessage, Offer, Donate, LiveSettings, RaffleParticipant, Winner, ScheduledComment, RaffleFormConfig, WinnerMessageConfig } from '@/types/live';
import { sorteioComments, interacaoComments, donateNames, donateMessages } from '@/data/comments';

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useLiveStore = () => {
  const [settings, setSettings] = useState<LiveSettings>(() => {
    const saved = localStorage.getItem('liveSettings');
    const defaultSettings = {
      userName: 'Visitante',
      videoUrl: '',
      viewerCount: 79,
      isLive: true,
      startTime: new Date(),
    };
    
    // SEMPRE verificar se há um participante cadastrado primeiro
    const savedParticipantId = localStorage.getItem('userParticipantId');
    let userName = 'Visitante';
    
    if (savedParticipantId) {
      const savedParticipants = localStorage.getItem('raffleParticipants');
      if (savedParticipants) {
        try {
          const participants = JSON.parse(savedParticipants);
          const currentParticipant = participants.find((p: any) => p.id === savedParticipantId);
          if (currentParticipant && currentParticipant.name) {
            userName = currentParticipant.name;
          }
        } catch (e) {
          console.error('Erro ao carregar participantes:', e);
        }
      }
    }
    
    if (saved) {
      const parsed = JSON.parse(saved);
      // Priorizar o nome do participante sobre o nome salvo
      if (userName !== 'Visitante') {
        parsed.userName = userName;
      }
      return parsed;
    }
    
    // Se não há settings salvos, usar o nome do participante se existir
    return {
      ...defaultSettings,
      userName,
    };
  });

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [donates, setDonates] = useState<Donate[]>([]);
  const [currentOffer, setCurrentOffer] = useState<Offer | null>(null);
  const [activeDonate, setActiveDonate] = useState<Donate | null>(null);
  const [participants, setParticipants] = useState<RaffleParticipant[]>(() => {
    const saved = localStorage.getItem('raffleParticipants');
    return saved ? JSON.parse(saved).map((p: any) => ({
      ...p,
      timestamp: new Date(p.timestamp),
    })) : [];
  });
  const [currentWinners, setCurrentWinners] = useState<Winner[]>(() => {
    const saved = localStorage.getItem('currentWinners');
    return saved ? JSON.parse(saved).map((w: any) => ({
      ...w,
      timestamp: new Date(w.timestamp),
      raffleDate: new Date(w.raffleDate),
    })) : [];
  });
  const [userParticipantId, setUserParticipantId] = useState<string | null>(() => {
    return localStorage.getItem('userParticipantId');
  });
  const [scheduledComments, setScheduledComments] = useState<ScheduledComment[]>(() => {
    const saved = localStorage.getItem('scheduledComments');
    return saved ? JSON.parse(saved).map((c: any) => ({
      ...c,
      createdAt: new Date(c.createdAt),
    })) : [];
  });
  const [liveStartTime, setLiveStartTime] = useState<Date | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const addMessageRef = useRef<(message: Omit<ChatMessage, 'id' | 'timestamp'>) => void>();
  
  // Raffle form configuration
  const [raffleFormConfig, setRaffleFormConfig] = useState<RaffleFormConfig>(() => {
    const saved = localStorage.getItem('raffleFormConfig');
    return saved ? JSON.parse(saved) : {
      image: '',
      title: 'Sorteio de iPhone!',
      emoji: '🍎',
      description: 'Preencha seus dados para garantir sua vaga no sorteio',
      buttonText: 'Garantir Minha Vaga 🍀',
      successTitle: 'Cadastro realizado!',
      successMessage: 'Você está participando do sorteio. Boa sorte! 🍀',
      floatingButtonText: 'Garantir Vaga no Sorteio',
      consentText: 'Ao se cadastrar, você concorda em receber comunicações sobre o sorteio',
    };
  });

  // Winner message configuration
  const [winnerMessageConfig, setWinnerMessageConfig] = useState<WinnerMessageConfig>(() => {
    const saved = localStorage.getItem('winnerMessageConfig');
    return saved ? JSON.parse(saved) : {
      chatMessage: 'Parabéns {name}! Você ganhou o iPhone!',
      bannerTitle: '🎉 PARABÉNS! 🎉',
      bannerMessage: 'Você ganhou o iPhone! 🍎📱',
      bannerSubMessage: 'Você será contactado em breve para receber seu prêmio!',
      showPurchaseButton: false,
      purchaseButtonText: 'Comprar Agora',
      purchaseButtonLink: '',
    };
  });

  // Atualizar nome do usuário quando participantes são carregados
  useEffect(() => {
    if (userParticipantId && participants.length > 0) {
      const currentParticipant = participants.find(p => p.id === userParticipantId);
      if (currentParticipant && currentParticipant.name) {
        // SEMPRE atualizar o nome, mesmo que seja igual (força atualização)
        setSettings(prev => {
          if (prev.userName !== currentParticipant.name) {
            const updated = {
              ...prev,
              userName: currentParticipant.name,
            };
            localStorage.setItem('liveSettings', JSON.stringify(updated));
            return updated;
          }
          return prev;
        });
      }
    }
  }, [userParticipantId, participants, settings.userName]);

  // Persist settings
  useEffect(() => {
    localStorage.setItem('liveSettings', JSON.stringify(settings));
  }, [settings]);

  // Persist participants
  useEffect(() => {
    localStorage.setItem('raffleParticipants', JSON.stringify(participants));
  }, [participants]);

  // Sincronizar participantes quando localStorage mudar em outra aba
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'raffleParticipants' && e.newValue) {
        try {
          const newParticipants = JSON.parse(e.newValue).map((p: any) => ({
            ...p,
            timestamp: new Date(p.timestamp),
          }));
          setParticipants(newParticipants);
        } catch (error) {
          console.error('Erro ao sincronizar participantes:', error);
        }
      }
      
      // Sincronizar ganhadores em tempo real
      if (e.key === 'currentWinners' && e.newValue) {
        try {
          const winners = JSON.parse(e.newValue).map((w: any) => ({
            ...w,
            timestamp: new Date(w.timestamp),
            raffleDate: new Date(w.raffleDate),
          }));
          setCurrentWinners(winners);
        } catch (error) {
          console.error('Erro ao sincronizar ganhadores:', error);
        }
      }
      
      // Sincronizar mensagens do chat em tempo real
      if (e.key === 'chatMessages' && e.newValue) {
        try {
          const newMessages = JSON.parse(e.newValue).map((m: any) => ({
            ...m,
            timestamp: new Date(m.timestamp),
          }));
          setMessages(newMessages);
        } catch (error) {
          console.error('Erro ao sincronizar mensagens:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Persist user participant ID
  useEffect(() => {
    if (userParticipantId) {
      localStorage.setItem('userParticipantId', userParticipantId);
    }
  }, [userParticipantId]);

  // Sincronizar userParticipantId quando localStorage mudar
  useEffect(() => {
    const savedId = localStorage.getItem('userParticipantId');
    if (savedId && savedId !== userParticipantId) {
      setUserParticipantId(savedId);
    }
  }, []);

  // Persist scheduled comments
  useEffect(() => {
    localStorage.setItem('scheduledComments', JSON.stringify(scheduledComments));
  }, [scheduledComments]);

  // Persist raffle form config
  useEffect(() => {
    localStorage.setItem('raffleFormConfig', JSON.stringify(raffleFormConfig));
  }, [raffleFormConfig]);

  // Persist winner message config
  useEffect(() => {
    localStorage.setItem('winnerMessageConfig', JSON.stringify(winnerMessageConfig));
  }, [winnerMessageConfig]);

  // Sistema de timer para comentários agendados
  useEffect(() => {
    if (!liveStartTime) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    // Verificar comentários agendados a cada segundo
    timerRef.current = setInterval(() => {
      if (!liveStartTime || !addMessageRef.current) return;

      const currentTime = Math.floor((new Date().getTime() - liveStartTime.getTime()) / 1000); // segundos desde o início
      
      setScheduledComments(prev => {
        const pending = prev.filter(c => !c.sent && currentTime >= c.scheduledTime);
        
        // Marcar como enviados e enviar mensagens
        if (pending.length > 0) {
          // Enviar comentários pendentes usando a ref
          pending.forEach((scheduled) => {
            if (addMessageRef.current) {
              addMessageRef.current({
                username: scheduled.username,
                message: scheduled.message,
                type: 'normal',
              });
            }
          });

          return prev.map(c => 
            pending.some(p => p.id === c.id) ? { ...c, sent: true } : c
          );
        }
        
        return prev;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [liveStartTime]);

  // Update settings
  const updateSettings = useCallback((updates: Partial<LiveSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  }, []);

  // Add single message
  const addMessage = useCallback((message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newMessage: ChatMessage = {
      ...message,
      id: generateId(),
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  // Atualizar ref do addMessage
  useEffect(() => {
    addMessageRef.current = addMessage;
  }, [addMessage]);

  // Fire random sorteio comments
  const fireSorteioComments = useCallback((count: number = 5, intervalMs: number = 800) => {
    const shuffled = [...sorteioComments].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);
    
    selected.forEach((comment, index) => {
      setTimeout(() => {
        addMessage({
          username: comment.username,
          message: comment.message,
          type: 'sorteio',
        });
      }, index * intervalMs);
    });
  }, [addMessage]);

  // Fire random interacao comments
  const fireInteracaoComments = useCallback((count: number = 5, intervalMs: number = 1000) => {
    const shuffled = [...interacaoComments].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);
    
    selected.forEach((comment, index) => {
      setTimeout(() => {
        addMessage({
          username: comment.username,
          message: comment.message,
          type: 'interacao',
        });
      }, index * intervalMs);
    });
  }, [addMessage]);

  // Fire offer
  const fireOffer = useCallback((offer: Omit<Offer, 'id' | 'isVisible'>) => {
    const newOffer: Offer = {
      ...offer,
      id: generateId(),
      isVisible: true,
    };
    setCurrentOffer(newOffer);
    setOffers(prev => [...prev, newOffer]);
  }, []);

  // Hide current offer
  const hideOffer = useCallback(() => {
    setCurrentOffer(null);
  }, []);

  // Fire donate
  const fireDonate = useCallback((donate?: { username?: string; amount?: string; message?: string }) => {
    const randomName = donateNames[Math.floor(Math.random() * donateNames.length)];
    const randomMessage = donateMessages[Math.floor(Math.random() * donateMessages.length)];
    const randomAmount = `R$ ${(Math.random() * 100 + 10).toFixed(2).replace('.', ',')}`;

    const newDonate: Donate = {
      id: generateId(),
      username: donate?.username || randomName,
      amount: donate?.amount || randomAmount,
      message: donate?.message || randomMessage,
      timestamp: new Date(),
    };

    setActiveDonate(newDonate);
    setDonates(prev => [...prev, newDonate]);

    // Auto hide after animation
    setTimeout(() => {
      setActiveDonate(null);
    }, 5000);
  }, []);

  // Clear all messages
  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  // Simulate viewer count changes
  const simulateViewers = useCallback(() => {
    const change = Math.floor(Math.random() * 5) - 2;
    setSettings(prev => ({
      ...prev,
      viewerCount: Math.max(10, prev.viewerCount + change),
    }));
  }, []);

  // Register participant
  const registerParticipant = useCallback((data: { name: string; phone: string }) => {
    const newParticipant: RaffleParticipant = {
      id: generateId(),
      name: data.name,
      cpf: '', // CPF não é mais obrigatório
      phone: data.phone,
      timestamp: new Date(),
    };
    
    // Salvar no estado
    setParticipants(prev => {
      const updated = [...prev, newParticipant];
      // Salvar IMEDIATAMENTE no localStorage
      localStorage.setItem('raffleParticipants', JSON.stringify(updated));
      return updated;
    });
    
    // Salvar userParticipantId IMEDIATAMENTE
    setUserParticipantId(newParticipant.id);
    localStorage.setItem('userParticipantId', newParticipant.id);
    
    // Atualizar o nome do usuário nas configurações IMEDIATAMENTE
    setSettings(prev => {
      const updated = {
        ...prev,
        userName: data.name,
      };
      // Salvar imediatamente no localStorage
      localStorage.setItem('liveSettings', JSON.stringify(updated));
      return updated;
    });
    
    // Disparar evento customizado para sincronizar entre abas
    window.dispatchEvent(new CustomEvent('participantRegistered', { detail: newParticipant }));
    
    return newParticipant.id;
  }, []);

  // Check if user is registered
  const isUserRegistered = useCallback(() => {
    return userParticipantId !== null && participants.some(p => p.id === userParticipantId);
  }, [userParticipantId, participants]);

  // Select winners manually
  const selectWinners = useCallback((participantIds: string[]) => {
    if (participantIds.length === 0) {
      return [];
    }

    const selectedParticipants = participants.filter(p => participantIds.includes(p.id));
    
    const winners: Winner[] = selectedParticipants.map(participant => ({
      ...participant,
      raffleDate: new Date(),
    }));

    setCurrentWinners(winners);
    
    // Salvar ganhadores no localStorage para histórico
    const savedWinners = JSON.parse(localStorage.getItem('raffleWinners') || '[]');
    savedWinners.push(...winners.map(w => ({
      ...w,
      timestamp: w.timestamp.toISOString(),
      raffleDate: w.raffleDate.toISOString(),
    })));
    localStorage.setItem('raffleWinners', JSON.stringify(savedWinners));

    // Salvar currentWinners no localStorage para que usuários possam ver se são ganhadores
    localStorage.setItem('currentWinners', JSON.stringify(winners.map(w => ({
      ...w,
      timestamp: w.timestamp.toISOString(),
      raffleDate: w.raffleDate.toISOString(),
    }))));

    // Adicionar mensagens no chat para cada ganhador IMEDIATAMENTE (sem delay para primeira)
    winners.forEach((winner, index) => {
      // Substituir {name} na mensagem configurável
      const chatMsg = winnerMessageConfig.chatMessage.replace('{name}', winner.name);
      
      // Primeira mensagem imediatamente, outras com pequeno delay
      setTimeout(() => {
        addMessage({
          username: '🎉 SISTEMA 🎉',
          message: chatMsg,
          type: 'winner',
          winnerData: {
            name: winner.name,
            phone: winner.phone,
            telephone: winner.telephone,
          },
        });
      }, index * 300); // Delay reduzido para 300ms entre cada mensagem
    });

    // Disparar evento para sincronizar entre abas (tempo real)
    window.dispatchEvent(new CustomEvent('winnersSelected', { detail: winners }));
    
    // Também salvar no localStorage com timestamp para verificação em tempo real
    localStorage.setItem('winnersSelectedTimestamp', Date.now().toString());
    
    // Disparar evento storage manualmente para sincronizar na mesma aba
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'currentWinners',
      newValue: JSON.stringify(winners.map(w => ({
        ...w,
        timestamp: w.timestamp.toISOString(),
        raffleDate: w.raffleDate.toISOString(),
      }))),
    }));

    return winners;
  }, [participants, addMessage, winnerMessageConfig]);

  // Close winner notification
  const closeWinners = useCallback(() => {
    setCurrentWinners([]);
  }, []);

  // Get all participants (for admin/remarketing)
  const getAllParticipants = useCallback(() => {
    return participants;
  }, [participants]);

  // Recarregar participantes do localStorage (útil para admin)
  const reloadParticipants = useCallback(() => {
    const saved = localStorage.getItem('raffleParticipants');
    if (saved) {
      try {
        const loaded = JSON.parse(saved).map((p: any) => ({
          ...p,
          timestamp: new Date(p.timestamp),
        }));
        setParticipants(loaded);
      } catch (error) {
        console.error('Erro ao recarregar participantes:', error);
      }
    }
  }, []);

  // Add scheduled comment
  const addScheduledComment = useCallback((comment: Omit<ScheduledComment, 'id' | 'sent' | 'createdAt'>) => {
    const newComment: ScheduledComment = {
      ...comment,
      id: generateId(),
      sent: false,
      createdAt: new Date(),
    };
    setScheduledComments(prev => [...prev, newComment]);
    return newComment.id;
  }, []);

  // Remove scheduled comment
  const removeScheduledComment = useCallback((id: string) => {
    setScheduledComments(prev => prev.filter(c => c.id !== id));
  }, []);

  // Clear all scheduled comments
  const clearScheduledComments = useCallback(() => {
    setScheduledComments([]);
  }, []);

  // Get current live time in seconds
  const getCurrentLiveTime = useCallback(() => {
    if (!liveStartTime) return 0;
    return Math.floor((new Date().getTime() - liveStartTime.getTime()) / 1000);
  }, [liveStartTime]);

  // Start live timer
  const startLiveTimer = useCallback(() => {
    setLiveStartTime(new Date());
  }, []);

  // Reset live timer
  const resetLiveTimer = useCallback(() => {
    setLiveStartTime(null);
    // Marcar todos os comentários como não enviados
    setScheduledComments(prev => prev.map(c => ({ ...c, sent: false })));
  }, []);

  // Update raffle form config
  const updateRaffleFormConfig = useCallback((updates: Partial<RaffleFormConfig>) => {
    setRaffleFormConfig(prev => ({ ...prev, ...updates }));
  }, []);

  // Update winner message config
  const updateWinnerMessageConfig = useCallback((updates: Partial<WinnerMessageConfig>) => {
    setWinnerMessageConfig(prev => ({ ...prev, ...updates }));
  }, []);

  // Check if current user is a winner
  const isCurrentUserWinner = useCallback(() => {
    if (!userParticipantId || currentWinners.length === 0) return false;
    return currentWinners.some(w => w.id === userParticipantId);
  }, [userParticipantId, currentWinners]);

  // Get current user winner data
  const getCurrentUserWinner = useCallback(() => {
    if (!userParticipantId || currentWinners.length === 0) return null;
    return currentWinners.find(w => w.id === userParticipantId) || null;
  }, [userParticipantId, currentWinners]);

  // Get current user participant data
  const getCurrentUserParticipant = useCallback(() => {
    if (!userParticipantId) return null;
    return participants.find(p => p.id === userParticipantId) || null;
  }, [userParticipantId, participants]);

  return {
    settings,
    messages,
    offers,
    donates,
    currentOffer,
    activeDonate,
    participants,
    currentWinners,
    isUserRegistered: isUserRegistered(),
    isCurrentUserWinner: isCurrentUserWinner(),
    currentUserWinner: getCurrentUserWinner(),
    currentUserParticipant: getCurrentUserParticipant(),
    userParticipantId,
    raffleFormConfig,
    winnerMessageConfig,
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
    selectWinners,
    closeWinners,
    getAllParticipants,
    reloadParticipants,
    scheduledComments,
    addScheduledComment,
    removeScheduledComment,
    clearScheduledComments,
    getCurrentLiveTime,
    startLiveTimer,
    resetLiveTimer,
    updateRaffleFormConfig,
    updateWinnerMessageConfig,
  };
};
